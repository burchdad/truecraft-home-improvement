# Website conversion measurement

The existing production-only Google Analytics tag remains unchanged. Two fixed-name events are added to the browser queue only when the tag is present:

- `estimate_request_accepted`: emitted once after a successful, verified email-service acceptance response. It does not prove inbox delivery, a booked job, or a qualified lead. Failed/invalid requests and retries without acceptance do not fire it.
- `phone_link_click`: emitted on a non-cancelled click of a telephone link. It is a contact-intent signal, not a completed call or lead.

No event includes inquiry contents, request IDs, phone numbers, email addresses, or other custom parameters. Analytics failure cannot interfere with the visitor experience.

After deployment approval, verify the configured GA4 property's event names and incoming data using a non-production controlled test or real subsequent traffic, and mark `estimate_request_accepted` as a key event only if appropriate and not redundant with an existing equivalent. Keep phone-click intent separate from confirmed leads. The GA4 account configuration was not confirmed, and no real customer inquiry or telephone call was generated during this change.
