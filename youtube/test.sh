#!/bin/sh
# test.sh <workflow file> <image>: imports the workflow and its credentials into a fresh n8n and runs it once.
set -eu
here=$(cd "$(dirname "$0")" && pwd); mkdir -p "$here/.run"; chmod 777 "$here/.run"
python3 - "$here/.run/credentials.json" <<'PY'
import json, os, sys
key, token = os.environ.get("SUPRSONIC_API_KEY", ""), "choose-a-password"
one = lambda id, name, value: {"id": id, "name": name, "type": "httpHeaderAuth", "data": {"name": "Authorization", "value": f"Bearer {value}"}}
json.dump([one("suprsonicKey0001", "Suprsonic API key", key), one("ownServerToken01", "yt-dlp-api token", token),
           {"id": "suprsonicNode001", "name": "Suprsonic API", "type": "suprsonicApi", "data": {"apiKey": key}}], open(sys.argv[1], "w"))
PY
id=$(python3 -c "import json, sys; print(json.load(open(sys.argv[1]))['id'])" "$here/$1")
# A first start, as a person would, makes n8n's own encryption key. Then its command line imports and runs.
docker volume rm -f n8n-home > /dev/null; docker rm -f n8n > /dev/null 2>&1 || true
docker run -d --name n8n -p 5678:5678 -v n8n-home:/home/node/.n8n "$2" > /dev/null
for _ in $(seq 90); do curl -fs http://localhost:5678/healthz/readiness > /dev/null && break; sleep 1; done
docker rm -f n8n > /dev/null
# The Suprsonic node, put where n8n keeps the community nodes installed from its own screen.
docker run --rm -v n8n-home:/home/node/.n8n --entrypoint sh "$2" -c "mkdir -p /home/node/.n8n/nodes && cd /home/node/.n8n/nodes && npm install --silent --no-audit --no-fund --ignore-scripts --legacy-peer-deps n8n-nodes-suprsonic@${NODE_VERSION:-0.3.3}" || echo "the node did not install"
docker run --rm --network youtube -v "$here:/w:ro" -v n8n-home:/home/node/.n8n -e NODES_EXCLUDE='[]' --entrypoint sh "$2" -c "
  n8n import:credentials --input=/w/.run/credentials.json && n8n import:workflow --input=/w/$1 && n8n execute --id=$id --rawOutput" > "$here/.run/out.txt" 2>&1 || true
rm -f "$here/.run/credentials.json"
python3 - "$here/.run/out.txt" "$1" <<'PY'
import re, sys
text = open(sys.argv[1], errors="replace").read()
sizes = re.findall(r'"fileSize":\s*"([^"]+)"', text)
types = re.findall(r'"mimeType":\s*"([^"]+)"', text)
said = "\n".join(l for l in text.splitlines() if "igration" not in l)
why = re.findall(r"Sign in to confirm[^\"\\]{0,20}|This content isn.t available|Unrecognized node[^\n\"]{0,80}|refused_by_site", said)
print("arrived" if sizes else "refused", sys.argv[2], sizes[-1:], types[-1:], [] if sizes else why[:3])
if not sizes and not why: print(said[-1800:])
PY
