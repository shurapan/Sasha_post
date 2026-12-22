# Save important messages in Starred

**Status** Ready for QA  
**Product** Sasha Post · Mail dashboard  
**Delivery** feature/starred → main

As a mailbox user, I want to collect important received messages in one place so I can return to them without searching my inbox.

## Acceptance criteria

- AC01 — Navigation. Show Starred immediately below Inbox. Its badge shows the total number of starred messages, including read messages, even when filters are active. With none saved, hide the badge.
- AC02 — Add. Each Inbox row has a star control. Clicking it adds the message once, fills the star and updates the badge immediately without opening the message or changing its read status.
- AC03 — List. Starred contains only saved messages, newest first. Opening one displays the original content and marks it read in both views. The message stays in Inbox.
- AC04 — Remove. Clicking a filled star in either list removes it from Starred immediately and updates the badge. The original stays in Inbox with its current read status.
- AC05 — Persistence. Reloading the same tab after adding or removing stars must restore the latest selection and count in the same browser profile. Reopening Inbox on reload is acceptable.
- AC06 — Search and filter. In Starred, match a case-insensitive substring of the sender or subject. Unread narrows those results to unread messages. Show “No messages found.” for a filtered list with no matches.
- AC07 — Empty state. When there are no saved messages and no filter is active, show “No starred messages yet.” and a “Go to Inbox” button that opens Inbox. Apply this also after removing the last star.

## Scope and test data

Only Inbox messages can be starred. Sent and Archive remain unchanged. Use a fresh browser profile and the demo account. Mia Chen is newer than Daniel Park. Both start unread. Olivia Reed starts read. Cross-device sync and server authentication are out of scope.
