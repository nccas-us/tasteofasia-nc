# Feature: Contact and Newsletter

## Goal
Allow visitors to contact organizers and join updates.

## Contact Page
Route: `/contact`

Fields:
- Name
- Email
- Phone optional
- Topic
- Message

Insert into `contact_messages`.

## Newsletter Signup
Component appears on home page and footer.

Fields:
- Email
- Name optional
- Interest optional

Insert into `newsletter_signups`.

## Spam Prevention MVP
- Add honeypot field.
- Add simple rate-limiting later.
- CAPTCHA can be added later if spam appears.

## Acceptance Criteria
- Contact form stores message.
- Newsletter signup deduplicates email.
- User receives friendly confirmation.
