for d in "$@"; do sed "s#pp-fuels/#$d/#; s#split('pp-fc-')\[1\]#split('/')[-1]#" /tmp/chk.py > /tmp/c6.py; python3 /tmp/c6.py | grep -E "~|offpage|checked|svg"; done
