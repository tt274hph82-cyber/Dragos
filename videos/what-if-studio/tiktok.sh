#!/bin/bash
# tiktok.sh <slug> : TikTok upload version of youtube/<slug>-9x16.mp4 (the user asked to optimise the videos for TikTok).
#  - H.264 High@4.1, 1080x1920, 30 fps CFR, yuv420p, BT.709 tags, a keyframe every 2 s, VBR capped at 6 Mbit/s
#    (TikTok re-encodes to ~2-4 Mbit/s; a higher upload bitrate only slows the upload) -> about 80-90 MB for 2 min
#  - AAC-LC 192 kbit/s 48 kHz stereo, loudness kept at -14 LUFS, true peak limited to -1 dBTP so TikTok's AAC
#    re-encode doesn't clip; faststart (moov first) so it starts instantly
#  - a cover JPG from the hook frame (TikTok lets you upload or pick a cover)
# Output: youtube/<slug>-tiktok.mp4 and youtube/<slug>-tiktok-cover.jpg
set -e
SLUG=$1
cd "$(dirname "$0")/../.."
IN=youtube/$SLUG-9x16.mp4
OUT=youtube/$SLUG-tiktok.mp4
[ -f "$IN" ] || { echo "missing $IN"; exit 1; }
ffmpeg -v error -y -i "$IN" \
  -c:v libx264 -preset slow -profile:v high -level 4.1 -pix_fmt yuv420p -r 30 \
  -crf 19 -maxrate 6M -bufsize 12M -g 60 -keyint_min 30 -sc_threshold 0 \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -af "alimiter=limit=0.89:level=false" -c:a aac -b:a 192k -ar 48000 -ac 2 \
  -movflags +faststart "$OUT"
ffmpeg -v error -y -ss 0.4 -i "$IN" -frames:v 1 -q:v 2 "youtube/$SLUG-tiktok-cover.jpg"
SZ=$(du -m "$OUT" | cut -f1)
LU=$(ffmpeg -hide_banner -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tr -s ' ' | tr '\n' ' ')
echo "$OUT: ${SZ} MB; $LU"
