#!/bin/bash
# Controllo sintassi + test funzionali su sorgente e su index.html minificato
cd "$(dirname "$0")"
for f in Index-SORGENTE.html ../index.html; do
  echo "== $f"; bash chk.sh "$f"
  for t in smoke regr feat68 feat69 feat70 feat71 feat72 feat73 feat74 feat75 feat76 feat78 feat82 feat83 feat84 feat85 feat86 feat87 feat88 feat89 feat90 feat91 feat92 feat93 feat94 feat95 feat96 feat97 feat99 feat100 feat101 feat102 feat103 feat104 feat105 feat106 feat107 feat108 feat110 feat111 feat112 feat113 feat114 feat115 feat116 feat118 feat119 feat120 feat121 feat122 feat123 feat124 feat125 feat126 feat127 feat128 feat129 feat130 feat131 feat132 feat133 feat134 feat135 feat136 feat137 feat138 feat142 feat143 feat144 feat145 feat146 feat147 feat148 feat150 feat160 feat162 feat170 feat171 feat172 feat173 feat176; do
    printf "%-8s " $t; node $t.js "$f" 2>&1 | grep -v 'SW\]' > /tmp/ft_t.txt
    echo "ok=$(grep -c '✓\|SMOKE OK' /tmp/ft_t.txt) fail=$(grep -c 'FAIL\|✗' /tmp/ft_t.txt)"; grep FAIL /tmp/ft_t.txt | head -3
  done
done
