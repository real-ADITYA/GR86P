#!/bin/sh
# Switches the dash panel's HDMI output off and back on at its native 1280x400. The cure for a panel that stays
# black after boot: run once by 86dash-kiosk when X starts, and by 86DASH on CANCEL x 5 (POST /display/reset).
# Picks the connected output that offers 1280x400, else HDMI-2 (the car's panel), or the one in $GR86_DISPLAY_OUTPUT.
# Works from X's own session or from root outside it (86dash.service): DISPLAY and XAUTHORITY default to the kiosk's.

LOG=${LOG:-/tmp/86dash-kiosk.log}
export DISPLAY="${DISPLAY:-:0}"
if [ -z "$XAUTHORITY" ]; then
    for f in /home/dietpi/.Xauthority /root/.Xauthority; do
        [ -r "$f" ] && { export XAUTHORITY="$f"; break; }
    done
fi

command -v xrandr >/dev/null 2>&1 || { echo "$(date '+%F %T') display reset: no xrandr" >> "$LOG"; exit 1; }

OUTPUT=${GR86_DISPLAY_OUTPUT:-$(xrandr --query 2>/dev/null | awk '
    / connected/ { out = $1; next }
    / disconnected/ { out = ""; next }
    out != "" && /^   / && $1 == "1280x400" { print out; exit }')}
OUTPUT=${OUTPUT:-HDMI-2}  # the car's panel, if it lists no modes while black
if [ -z "$OUTPUT" ] || ! xrandr --query 2>/dev/null | grep -q "^$OUTPUT connected"; then
    echo "$(date '+%F %T') display reset: $OUTPUT is not connected" >> "$LOG"
    exit 1
fi

echo "$(date '+%F %T') resetting $OUTPUT" >> "$LOG"
xrandr --output "$OUTPUT" --off >> "$LOG" 2>&1
sleep 2
xrandr --output "$OUTPUT" --mode 1280x400 --rate 60 --primary >> "$LOG" 2>&1
status=$?
echo "$(date '+%F %T') $OUTPUT reset finished (status $status)" >> "$LOG"
exit $status
