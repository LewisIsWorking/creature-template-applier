# Live check

`npm run check:live` applies every template to an NPC in a running world and reads back what the
system made of it. It creates an NPC, so use a throwaway world.

Run it with the Foundry live-check runner against C99 (PF2e) and C98 (SF2e) when the stack is
green and no players are active:

```sh
W=c99 DSN=1 bash ~/.claude/scripts/foundry-c99-live/run-c99.sh
W=c98 DSN=1 bash ~/.claude/scripts/foundry-c99-live/run-c99.sh
```

The script lives at `scripts/live-check.ts`. Record the stack after a green run in
`docs/upstream.json`.