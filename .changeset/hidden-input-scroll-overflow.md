---
"@ui-sdk/core": patch
---

A select or combobox inside a scroll area no longer lengthens the scroll container around it. The hidden form input is anchored to the start of its containing block, so it cannot add scrollable overflow.
