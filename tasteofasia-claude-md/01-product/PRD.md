# Product Requirements Document

## MVP Pages

### Public Pages
- Home
- Plan Your Visit
- Vendors
- Vendor Registration
- Performances
- Performance Group Registration
- Sponsors
- Volunteer
- About
- Contact
- FAQ

### Admin Pages
- Admin login
- Dashboard
- Vendor applications list/detail
- Performance applications list/detail
- Contact messages
- Sponsor entries
- Site settings

## MVP Features

### Home Page
- Hero section with date, location, and main call-to-action.
- Countdown to October 3.
- CTAs: Apply as Vendor, Register Performance Group, Become Sponsor, Contact Us.
- Promotional activity cards.
- Featured vendors/sponsors when available.

### Visitor Info
- Event date/time.
- Location and parking information.
- Family-friendly notes.
- What to bring.
- Accessibility notes.
- Weather/rain plan placeholder.

### Vendor Registration
Collect:
- Business name
- Contact name
- Email
- Phone
- Vendor type: food, dessert, beverage, craft, nonprofit, sponsor booth, other
- Cuisine/category
- Menu/products
- Electricity needs
- Tent/booth needs
- Food truck yes/no
- Required permits/licenses upload placeholder
- Liability insurance upload placeholder
- Notes

### Performance Group Registration
Collect:
- Group name
- Contact name
- Email
- Phone
- Performance type
- Number of performers
- Duration requested
- Music/audio needs
- Short bio
- Links to prior performances
- Special setup notes

### Contact
Collect:
- Name
- Email
- Phone optional
- Topic
- Message

### Mailing List
Collect:
- Email
- Optional name
- Optional interest category

## Admin Requirements
- Authentication required.
- Only approved administrator emails can access admin pages.
- Basic status workflow: new, reviewing, accepted, rejected, waitlist.
- Admin can add internal notes.
- Admin can export CSV later.

## Success Criteria
- Website deploys on Vercel.
- Domain points successfully to Vercel.
- Supabase stores all form submissions.
- Admin can view and update application statuses.
- Site works well on mobile.
- Lighthouse-friendly performance and accessibility.
