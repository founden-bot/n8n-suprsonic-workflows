# n8n with yt-dlp inside. n8n's image has no package manager, so yt-dlp comes as one ready file. Node, which n8n runs on, is the
# JavaScript runtime YouTube needs.
FROM n8nio/n8n:latest
USER root
ADD --chmod=755 https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp_musllinux /usr/local/bin/yt-dlp
USER node
