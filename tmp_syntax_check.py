import pathlib
import sys
text = pathlib.Path('src/components/home/Matches.jsx').read_text()
stack = []
pairs = {'{': '}', '[': ']', '(': ')'}
for i, ch in enumerate(text):
    if ch in '{[(':
        stack.append((ch, i))
    elif ch in '}])':
        if not stack:
            print('unmatched closing', ch, 'at', i)
            sys.exit(1)
        op, oi = stack.pop()
        if pairs[op] != ch:
            print('mismatch', op, 'at', oi, 'closed by', ch, 'at', i)
            sys.exit(1)
if stack:
    print('unmatched opens', stack[:20])
    sys.exit(1)
print('all matched')