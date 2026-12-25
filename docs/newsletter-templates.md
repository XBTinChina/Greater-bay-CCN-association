---
title: Newsletter templates
summary: Four concise newsletter formats with a shared masthead, clear action links and a consistent footer.
audience: coordinators
order: 55
---

Use the same GBA-CCN design for event announcements, weekly updates, monthly summaries, positions and special issues. Buttondown adds the logo, bilingual masthead and common footer to each email. Use `templates/newsletter/buttondown/body.html` for the date, lead and sections. See the [filled weekly example](https://github.com/XBTinChina/Greater-bay-CCN-association/blob/main/templates/newsletter/preview.html) for the visual layout.

## Design

Use a compact masthead and issue date, one clear lead item, short labelled sections and a consistent footer. Link the headlines and highlight the facts that help readers decide whether to follow them. Use a short inbox preview sentence when the sending editor supports it. Recurring digests start with the news; a greeting and sign-off are optional for personal messages such as a welcome.

Keep all four formats light: a compact white masthead with dark text and the existing small logo, a near-white page background and fine borders. Use the newsletter title as live text, with no banner image or reserved image space. Keep a white reading area in a single column about 640 pixels wide, with body text at least 16 pixels and comfortable line spacing. Use pale colour accents for key facts and violet for links. All essential information must remain readable with images blocked.

Keep the bilingual masthead, type sizes, colours and spacing consistent. Special issues can use a photograph or illustration below the issue date. Use a hosted image with descriptive alt text and keep the greeting in live text. Check the actual email preview in Buttondown before delivery.

Use as few words as possible without losing the facts needed to decide whether to click. Make titles clickable; bold dates, deadlines and other deciding facts. Prefer one descriptive link per item over a second “Read more” link to the same page. Add a separate registration or application link only when it serves a different action.

Keep each item to a linked title, essential facts and at most one short sentence. Usually 20–40 words for the lead and 10–25 for another item are enough, excluding names and required conditions; these are ceilings to aim below, not quotas. A three-item weekly email can fit in roughly 100–180 words including the footer. Keep dates, time zones, deadlines and relevant restrictions in the email; put full abstracts, biographies, job descriptions and application instructions behind the links. Remove greetings, sign-offs, repeated introductions, redundant summaries and empty sections.

## When to send

- Check weekly. Send only when there is something new or meaningfully changed to share; otherwise skip the week.
- Combine routine items into one email. A monthly summary is optional and replaces that week's update.
- Send a separate event or position announcement when waiting would make it less useful. Use attendee or group channels for routine event reminders.
- Check the sent issues in Buttondown to avoid duplicates. Repeat an item only for a useful update or approaching deadline, and say what has changed.
- These templates do not schedule or send emails. The repository's Weekly digest is an internal maintenance report.

## How to use

1. Choose a content outline below. Confirm dates, links and eligibility against the public event page or employer’s advert. Include the year and time zone. Only give an end time if confirmed. Use “Open until filled” only when the employer explicitly says so.
2. Copy the source of `templates/newsletter/buttondown/body.html` for the issue. Fill the date row and lead, then repeat or remove the section `<div>` as needed. An item consists of a linked `<h3>` and a short paragraph. For a personal greeting, keep the date and heading styles and use ordinary paragraphs in place of the seminar card. Remove unused fields and all braces.
3. Enter the subject separately. If a preview-text field is available, use it for the short preview sentence. Omit both labels from the email. Paste the filled HTML body in **Markdown mode**. Pasting the outline alone loses the body styling.
4. Check the **Email** preview at desktop and narrow widths. Look for one logo, one issue date, one contribution invitation and one set of subscription controls. Older issues may already contain their own branding. Start from the shared body to avoid duplicates.
5. Leave the issue in Draft for coordinator review of the text, links, audience and preview. Sending requires separate approval.

## Shared Buttondown settings

In [Settings → Email](https://buttondown.com/settings/email), GBA-CCN uses **Classic** and accent colour `#4c17b8`. The matching files are in `templates/newsletter/buttondown/`.

| File | Where it goes | Contents |
|---|---|---|
| `header.html` | Shared Header | 50 px network logo, English and Chinese names, Network Updates and the worldwide welcome |
| `body.html` | Each draft | Issue type, date, lead item and optional sections with inline styles |
| `footer.html` | Shared Footer | Contribution invitation, network name, website, contact, signup and subscription reminder |

The header and footer are already configured. Only edit these settings when changing the design for all future emails. Keep the matching files in sync. Buttondown adds personal unsubscribe and subscription management links automatically. Never copy a recipient’s links into the template.

Keep private meeting links, passcodes, subscriber details and private correspondence out of newsletters and this public repository. Use public event or registration pages; send private access details through the appropriate attendee channel. Share recordings and slides only with permission.

## 1. Event announcement

Use for a confirmed seminar, workshop or other event. Put the date, time, place and action near the title. Include attendance restrictions or registration requirements only as confirmed; omit unneeded fields.

```markdown
Subject: GBA-CCN | {Short event title} | {Day Month Year}
Preview text: {Speaker} · {Time and time zone} · {Online or city}

**Event · {Issue date}**

## [{Short event title}]({Full public event-page URL})

**{Weekday, day month year} · {Time and time zone}** · {Online platform or venue}

**{Speaker}** · {Institution}  
{One short sentence on the topic; omit if the title says enough.}

{If registration is required: **[Register by {confirmed deadline}]({Public registration URL})**.}
{If needed: {Confirmed eligibility, capacity or fee information}.}
```

## 2. Weekly update

The default. One useful item is enough. Use linked headlines and essential facts; omit an “In this issue” line in a short email. An approaching deadline or important change can lead instead of an event. Remove unused sections or metadata that does not apply.

```markdown
Subject: GBA-CCN | {Lead topic} + {Other main item}
Preview text: {Next event date or deadline and one useful detail}

**Weekly · {Day Month Year}**

## [{Lead item: specific title}]({Full public details URL})

**{Essential date, time and time zone}** · {Location or format}  
{Speaker or organiser}. {Optional short sentence on the topic.}

## Opportunities

**[{Role or research area}]({Full employer advert URL or network positions URL})**  
{Lab or institution} · {City}  
**Apply by {confirmed deadline}.** {Optional: one essential detail.}

## Around the network

**[{New lab, resource or update}]({Full public URL})**  
{One short sentence saying what is new; omit if the title says enough.}
```

## 3. Monthly summary

Optional; replaces that week's update. Use a few linked highlights, then upcoming events and deadlines. Delete empty sections and unchanged repeats.

```markdown
Subject: GBA-CCN | {Month Year} | {Lead highlight}
Preview text: {Main highlight} · {Next event or deadline}

**Monthly · {Month Year}**

## Highlights

**[{Outcome or resource}]({Full public URL})**  
{One short sentence on what is new or available.}

## Coming up

**[{Event title}]({Full public event-page URL})**  
**{Day month year, time and time zone}** · {Location or format}  
{Speaker or organiser}.

## Opportunities

**[{Role}]({Full employer advert URL or network positions URL})**  
{Lab or institution} · {City}  
**Apply by {confirmed deadline}.**
```

## 4. Position announcement

Usually include openings in the weekly update. For a separate announcement, retain the role, institution, location, deadline and essential eligibility. Link the title to the full advert. Add funding or duration only when useful and confirmed.

```markdown
Subject: GBA-CCN | {Role} at {Institution}
Preview text: {Research area} · {City} · {Confirmed deadline}

**Position · {Issue date}**

## [{Role or research area}]({Full employer advert URL or network positions URL})

**{Lab or institution} · {City}**  
**Apply by {confirmed deadline}**

{One short sentence on the work.}

**Required:** {Essential qualification or eligibility only}.
{If useful: **Start / duration / funding:** {Confirmed details}.}
```

## Before sending

Link the event title to its public page and use “Register” only for a registration page. Link positions to the employer’s advert or the network’s positions list. Use the coordinator page for general contact.

Check for unfilled placeholders and empty sections; verify current dates, eligibility and deadlines; open the links; preview at a narrow width; and confirm the intended audience and automatic unsubscribe footer. After sending, use Buttondown's sent record as the history. Keep subscriber addresses and delivery reports out of the repository.

## Examples used to inform this revision

These are layout references, not sources for GBA-CCN announcements. Our wording and artwork are our own.

- [SNL, September 2025](https://www.neurolang.org/newsletters/SNL_September_2025.pdf): dated masthead, society news before grouped opportunities, clear submission route.
- [CNS newsletter](https://www.cogneurosociety.org/newsletter/): stable society, meeting and recruitment sections. Borrow the hierarchy while keeping our listings shorter.
- [SfN Nexus, issue displayed as 1 November 2024](https://www.sfn.org/publications/nexus-member-newsletter): linked headlines with short descriptions and concrete actions.
- [OHBMonthly, May 2024](https://humanbrainmapping.org/i4a/email/browserEmailMessage.cfm?bTest=1&campaignID=4085&contactID=%25%25contactID%25%25&recipID=%25%25recipID%25%25): contents and deadlines, short job summaries and an invitation to contribute.

