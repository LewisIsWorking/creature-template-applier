# Live check

`npm run check:live` applies every template to an NPC in a running world and reads back what the
system made of it. It creates an NPC, so use a throwaway world.

Run it with the Foundry live-check runner against C99 (PF2e) and C98 (SF2e) when the stack is
green and no players are active:

```powershell
pwsh ~/.claude/scripts/foundry-c99-live/run-c99.sh -World c99 -Dsn 1
pwsh ~/.claude/scripts/foundry-c99-live/run-c99.sh -World c98 -Dsn 1
```

The script lives at `scripts/live-check.ts`. Record the stack after a green run in
`docs/upstream.json`.