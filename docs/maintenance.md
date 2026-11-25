# OpenAgenticPlatform.com maintenance tracker

Audited 2026-11-24 against checkout `6929d2a`. Site lint passed. The share-link check mounted the actual Scorecard component in React with jsdom and an existing local draft.

Claim a row by entering your name or task ID and setting the status to **In progress**. Use **Blocked** with the missing dependency if needed. Set **Done** after the acceptance check passes and record the fix commit or PR, the command or manual check, and its result. If a newer revision already resolves the item, record that evidence and close it. Keep status in this table.

| ID | Priority | Status | Owner | Fix and verification |
| --- | --- | --- | --- | --- |
| PLAT-01 | P1 | Done | — | `04a6a7c`. React DOM regression passed on initial share load, reopening the draft, and same-tab share navigation. Lint and Webpack production build passed. |

### PLAT-01 · Preserve the reader’s draft when viewing a shared scorecard

**Reproduced.** Loading `#s=222222` over a saved draft with six zeroes, a name and six notes replaced the stored draft with six twos, a blank name and blank notes. In [app/openness-scorecard/Scorecard.tsx](../app/openness-scorecard/Scorecard.tsx), restoring shared scores triggers draft autosave.

**Acceptance check.** Test fresh-page and same-tab share navigation. Viewing a link must leave a preexisting draft intact and the shared view must not inherit private notes. Reopen without a hash and verify the original name, scores and notes. Verify normal draft edits, export and sharing still work.
