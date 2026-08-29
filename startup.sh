#!/bin/sh
# Start the app on 0.0.0.0:8080 if it is not already healthy.
if curl -sf -o /dev/null --max-time 2 http://127.0.0.1:8080/; then
  exit 0
fi
cd /workspace
npm run dev > /tmp/bey-mod-dev.log 2>&1 &
# Wait briefly so revive scripts don't race the listener.
for i in 1 2 3 4 5 6 7 8 9 10; do
  if curl -sf -o /dev/null --max-time 1 http://127.0.0.1:8080/; then
    exit 0
  fi
  sleep 0.4
done
exit 0
