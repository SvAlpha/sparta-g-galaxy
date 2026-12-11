# Legacy content migration inventory

Scope: 16 Markdown snapshots in `_legacy/content/`. Titles and URLs below come from each file's front matter. Summaries are brief descriptions, not replacement copy. Routes are proposed destinations; blog slugs marked “candidate” are not currently present in [content/blog.ts](../content/blog.ts).

## Page and route inventory

| Source file | Old title | Old URL | Summary | New route |
|---|---|---|---|---|
| `a-z-guide-of-dubai-company-formation-with-bank-account.md` | A-z Guide Of Dubai Company Formation With Bank Account - Sparta | https://spartagconsultancy.com/a-z-guide-of-dubai-company-formation-with-bank-account/ | Blog article about Dubai company setup and bank accounts, followed by comments. | Candidate: `/blog/a-z-guide-of-dubai-company-formation-with-bank-account` |
| `about-us-company-registration-uae.md` | Company Registration in UAE \| Sparta Galexi Consultancy | https://spartagconsultancy.com/about-us-company-registration-uae/ | About, company setup support, claimed strengths, and company capabilities. | `/about` |
| `best-offshore-company-formation-service-uae-sparta-consultan.md` | Best Offshore Company Formation Service \| Sparta - Start your business journey in UAE easily | https://spartagconsultancy.com/best-offshore-company-formation-service-uae-sparta-consultancy/ | Offshore setup, comparisons with free zones, stated benefits, and banking. | `/services/offshore-formation` |
| `blogs-business-bank-account-opening-assistance-in-dubai-ifza.md` | Best PRO Services \| Blogs - Sparta \| Business Blogs \| Dubai, UAE | https://spartagconsultancy.com/blogs-business-bank-account-opening-assistance-in-dubai-ifza-free-zone-company-formation-dubai-sparta/ | Blog archive with excerpts and links to banking and company-setup articles. | No match as article content; archive/index destination is `/blog` |
| `careers-visa-solutions-business-setup-offshore-company-golde.md` | Careers \| Sparta - Company Formation in Dubai, UAE | https://spartagconsultancy.com/careers-visa-solutions-business-setup-offshore-company-golden-visa-pro-services-dubai-uae/ | Generic recruitment message and a form, without specific roles. | `/careers` |
| `company-formation-in-dubai-free-zones-sparta-management-cons.md` | Company Formation in Dubai Free zones \| Sparta - Free Zone Company Formation \| #UAE | https://spartagconsultancy.com/company-formation-in-dubai-free-zones-sparta-management-consultancies-ifza-rakez-sparta-consultancies/ | Free-zone setup guidance, process claims, and stated advantages. | `/services/free-zone-setup` |
| `company-registration-in-dubai.md` | Company Registration in Dubai \| Sparta - Business Setup Solutions | https://spartagconsultancy.com/company-registration-in-dubai/ | Company-registration sales copy, a time claim, and a lead form. | `/services/company-formation` |
| `contact-us.md` | Contact Us - Sparta Business Set Up Services | https://spartagconsultancy.com/contact-us/ | Contact form, address, phone, email, and map link. | `/contact` |
| `corporate-bank-account-opening-in-dubai.md` | Corporate Bank Account Opening In Dubai \| Sparta - How to Open a Bank Account in UAE? | https://spartagconsultancy.com/corporate-bank-account-opening-in-dubai/ | Corporate banking support, application preparation, and bank account claims. | `/services/corporate-banking` |
| `dubai-company-formation-experts.md` | Dubai Company Formation Experts \| Sparta Galexi Consultancy | https://spartagconsultancy.com/dubai-company-formation-experts/ | PRO support, visas, labour and immigration paperwork. | `/services/pro-services` |
| `faq-company-formation-in-uae-company-liquidation-in-uae-duba.md` | UAE Business Setup FAQ \| Sparta - Business in Dubai, UAE | https://spartagconsultancy.com/faq-company-formation-in-uae-company-liquidation-in-uae-dubai-company-formation-registration-in-dubai-uae/ | Business setup and bank account questions, including eligibility, timing, banks, and charges. | `/faq` |
| `home.md` | Business Setup in Dubai and the UAE \| Sparta Consultancy | https://spartagconsultancy.com/ | Homepage copy, packages, services, claims, testimonials, and article previews. | `/` |
| `how-to-open-bank-account-in-dubai-from-india.md` | How To Open Bank Account In Dubai From India - Sparta | https://spartagconsultancy.com/how-to-open-bank-account-in-dubai-from-india/ | Blog article about bank account applications for people based in India. | Candidate: `/blog/how-to-open-bank-account-in-dubai-from-india` |
| `how-to-open-company-bank-account-in-dubai.md` | How To Open Company Bank Account In Dubai - Sparta | https://spartagconsultancy.com/how-to-open-company-bank-account-in-dubai/ | Blog article about company bank account applications in Dubai, followed by comments. | Candidate: `/blog/how-to-open-company-bank-account-in-dubai` |
| `mainland-company-formation-in-dubai-sparta-management-consul.md` | Mainland Company Formation in Dubai \| Sparta - Corporate Service Providers \| #UAE | https://spartagconsultancy.com/mainland-company-formation-in-dubai-sparta-management-consultancies/ | Mainland setup guidance and claims about market access and operating rights. | `/services/mainland-setup` |
| `uae-company-formation-services.md` | Company Formation Services Dubai \| Sparta Galexi Consultancy | https://spartagconsultancy.com/uae-company-formation-services/ | Services overview linking company formation, banking, PRO, mainland, and offshore services. | No single slug match; overview source for `/services` and its service routes |

Candidate blog slugs are suggested from source filenames only. The current [content/blog.ts](../content/blog.ts) contains different sample slugs, so these articles do not yet have exact content/route matches.

## Repeated boilerplate and template material

- The WordPress navigation, logo, “24/7 Support” label, phone, “Email Us” contact, and footer are repeated throughout the snapshots. Some files contain the header/menu more than once.
- Repeated address: Diamond Sky, Business Centre, Al Moosa Tower 2, 4th Floor, Office Number 15, Sheikh Zayed Road, Dubai, UAE. It is paired with the same Google Maps short link.
- Repeated contact references: `+971 56 672 7809` (`tel:+971566727809`) and `info@spartagconsultancy.com` (`mailto:info@spartagconsultancy.com`).
- Repeated navigation targets include the old About, Services, free-zone, mainland, offshore, bank account, PRO, FAQ, Blogs, Careers, and Contact URLs. Treat these as shared navigation, not page copy.
- The footer repeatedly includes social links, a 2024 copyright line, and a DEDOTE credit/link. Do not copy these as page-specific content without confirmation.
- No cookie/consent banner text was found in the 16 files.
- The following six image references occur in every file and appear to be shared shell assets:
  - `https://spartagconsultancy.com/wp-content/uploads/2024/07/sparta-logo1.png`
  - `https://spartagconsultancy.com/wp-content/themes/advisol/assets/img/icons/home1-header-icon.svg`
  - `https://spartagconsultancy.com/wp-content/themes/advisol/assets/img/icons/contact-page-icon2.svg`
  - `https://spartagconsultancy.com/wp-content/uploads/2024/07/address-2.png`
  - `https://spartagconsultancy.com/wp-content/uploads/2024/07/phone-call.png`
  - `https://spartagconsultancy.com/wp-content/uploads/2024/07/mail.png`
- Shared external/contact links appearing in the shell:
  - `https://maps.app.goo.gl/pitFzF8BiRKm6MAaA`
  - `https://instagram.com/`
  - `https://twitter.com/`
  - `https://www.facebook.com/spartagalaxymc`
  - `https://www.linkedin.com/in/pradeepgupta-company-registration-in-dubai/`
  - `https://www.youtube.com/@SpartaManagementConsultancies`
  - `https://www.dedote.com/`
  - `tel:+971566727809`
  - `mailto:info@spartagconsultancy.com`
- Several `shtheme.com/demosd/advisol/` images and links are template/demo material, not client assets. The repeated “high quality of security systems...” service-card filler and the team/employee template copy in `home.md` also do not match the consultancy content.

## Images and page-specific external links

The shared image references and shared shell links above apply to all 16 files. Lists below contain the remaining image references and external links found in each file. Same-domain WordPress links are internal navigation/content links and are covered by the boilerplate note above.

### `a-z-guide-of-dubai-company-formation-with-bank-account.md`

- Images: `https://spartagconsultancy.com/wp-content/uploads/2024/07/images.jpeg`; Gravatar images: `https://secure.gravatar.com/avatar/4021b8f0ebc7c77e2c3fad5df14988d9940e5d7462f39d19e20b17ce0e86ffdd?s=100&d=mm&r=g`, `https://secure.gravatar.com/avatar/5a2c24d39b842186fca20e670b38428a30770314c8d46f1406376b66b347b0e5?s=100&d=mm&r=g`, `https://secure.gravatar.com/avatar/33e954d3c96a7fd5277ae64549aea9b4a62584ea42fa89c34e12539a8ba09579?s=100&d=mm&r=g`, `https://secure.gravatar.com/avatar/ca8f6cc6f248d9c7dda32400ebff4a1c481bc6a70ede0d6cc8753f66fe41886c?s=100&d=mm&r=g`, `https://secure.gravatar.com/avatar/6132df982c4008bb2c10ac338584e29b0bf311e4a286c4ae2daccafe38bbffc2?s=100&d=mm&r=g`, `https://secure.gravatar.com/avatar/60dbcbb056a85af73893a29f51b88a9b4acacac171a71a606dd678645be086f1?s=100&d=mm&r=g`.
- External links: `https://camile.vn/`; suspicious comment link `https://crm-pour-pme.fr/analyse-web/index.php?url=https%3A%2F%2Fvb.ckfu.org%2Fredirect-to%2F%3Fredirect%3Dhttps%253A%252F%252Flegalinform.org%252Ffast&title=e24`.

### `about-us-company-registration-uae.md`

- Images: `https://spartagconsultancy.com/wp-content/uploads/2023/11/about-company.png`, `https://spartagconsultancy.com/wp-content/uploads/2023/10/service3-img2.png`, `https://spartagconsultancy.com/wp-content/uploads/2023/11/service-page-img1.png`.
- External links: none beyond shared shell links.

### `best-offshore-company-formation-service-uae-sparta-consultan.md`

- Images: `https://spartagconsultancy.com/wp-content/uploads/2024/08/dubaii1.jpg`, `https://spartagconsultancy.com/wp-content/uploads/2024/08/meeting-tips.jpg`, `https://spartagconsultancy.com/wp-content/uploads/2024/08/business-people-e1722860843914.webp`.
- External links: none beyond shared shell links.

### `blogs-business-bank-account-opening-assistance-in-dubai-ifza.md`

- Images: `https://spartagconsultancy.com/wp-content/uploads/2024/07/How-To-Open-Company-Bank-Account-In-Dubai.avif`, `https://spartagconsultancy.com/wp-content/uploads/2024/07/images.jpeg`, `https://spartagconsultancy.com/wp-content/uploads/2023/09/How-To-Open-Bank-Account-In-Dubai-From-India.jpeg`.
- External links: none beyond shared shell links.

### `careers-visa-solutions-business-setup-offshore-company-golde.md`

- Images: `https://spartagconsultancy.com/wp-content/uploads/2024/08/careerss-1024x640.jpg`.
- External links: `http://formcraft-wp.com?source=pb` (form-builder attribution).

### `company-formation-in-dubai-free-zones-sparta-management-cons.md`

- Images: `https://spartagconsultancy.com/wp-content/uploads/2024/08/sparta-1.jpg`, `https://spartagconsultancy.com/wp-content/uploads/2024/08/consulting-.jpg`, `https://spartagconsultancy.com/wp-content/uploads/2024/08/free.jpg`.
- External links: none beyond shared shell links.

### `company-registration-in-dubai.md`

- Images: no page-specific images; shared shell images only.
- External links: `http://formcraft-wp.com?source=pb` (form-builder attribution).

### `contact-us.md`

- Images: `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/contact-page-icon3.svg`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/contact-page-icon1.svg`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/contact-page-icon2.svg`.
- External/contact links: `mailto:Info@spartagconsultancy.com` (capitalization differs from the shared address); `http://formcraft-wp.com?source=pb`; shared Google Maps link.

### `corporate-bank-account-opening-in-dubai.md`

- Images: `https://spartagconsultancy.com/wp-content/uploads/elementor/thumbs/AFAQ-qrhksxq99ulpvu5sgcr9vttthm9h5f48capdcxrwc0.jpg`, `https://spartagconsultancy.com/wp-content/uploads/2024/07/navigating-through-your-corporate-bank-account.jpg`.
- External links: none beyond shared shell links.

### `dubai-company-formation-experts.md`

- Images: `https://spartagconsultancy.com/wp-content/uploads/2024/08/meet.jpg`.
- External links: none beyond shared shell links.

### `faq-company-formation-in-uae-company-liquidation-in-uae-duba.md`

- Images: no page-specific images; shared shell images only.
- External links: none beyond shared shell links.

### `home.md`

- Images: `https://spartagconsultancy.com/wp-content/uploads/2024/07/home1-main1.webp`; `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/home1-main2.png`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/header1-shape.svg`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/h1-spahe2.svg`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/h1-spahe1.svg`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/h1-spahe3.svg`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/h1-spahe4.svg`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/h1-spahe5.svg`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/about1-img1.png`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/about1-img2.png`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/service1-icon1.svg`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/service1-icon2.svg`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/service1-icon3.svg`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/service1-icon4.svg`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/service1-icon5.svg`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/choose1-img.png`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/choose1-progress.png`, `https://spartagconsultancy.com/wp-content/uploads/2024/07/user-1.png`, `https://shtheme.com/demosd/advisol/wp-content/uploads/2023/10/team1-img.png`, and the three article thumbnails listed for the blog archive above.
- External links: `https://shtheme.com/demosd/advisol/?page_id=60` (template team page).

### `how-to-open-bank-account-in-dubai-from-india.md`

- Images: `https://spartagconsultancy.com/wp-content/uploads/2023/09/How-To-Open-Bank-Account-In-Dubai-From-India.jpeg`; Gravatar images: `https://secure.gravatar.com/avatar/4b84a1a1964740e2d73975d109684dd2e2cd5c88df4eb9d24c4bfbd03759e341?s=100&d=mm&r=g`, `https://secure.gravatar.com/avatar/4e6a3dc9aac63ae8cd31148110845ce01e7394889b68c1983780359ea68079e6?s=100&d=mm&r=g`, `https://secure.gravatar.com/avatar/47e0d7f6377d8e4be3e3e5bdd68534f7fba1747427bb94614adb496239515111?s=100&d=mm&r=g`.
- External links: none beyond shared shell links.

### `how-to-open-company-bank-account-in-dubai.md`

- Images: `https://spartagconsultancy.com/wp-content/uploads/2024/07/How-To-Open-Company-Bank-Account-In-Dubai.avif`; Gravatar images: `https://secure.gravatar.com/avatar/96aa73784542774beb7f687929186f237775491be9c1ca0e6a3fd33cacade452?s=100&d=mm&r=g`, `https://secure.gravatar.com/avatar/d029a0a01d8b37a7e7f515f747c30a8597fdd24b9db5177c59b1ceb88dbca1a2?s=100&d=mm&r=g`, `https://secure.gravatar.com/avatar/25311a7d4364288a7d2f11e96ba98343e060372cdd1a0d03d3c9aa831e8bc0d4?s=100&d=mm&r=g`.
- External links: `https://kukkataksi.fi/ru/glavnaja/`, `https://boutique.gucci1.ru`, `https://tealbookmarks.com/story18449279/nb` (comment links; treat as suspicious).

### `mainland-company-formation-in-dubai-sparta-management-consul.md`

- Images: `https://spartagconsultancy.com/wp-content/uploads/2024/08/meet1.png`, `https://spartagconsultancy.com/wp-content/uploads/2024/08/meet2-scaled.jpg`.
- External links: none beyond shared shell links.

### `uae-company-formation-services.md`

- Images: `https://spartagconsultancy.com/wp-content/uploads/2023/09/service-details1.png`, `https://spartagconsultancy.com/wp-content/uploads/2023/10/case2-img2.png`, `https://spartagconsultancy.com/wp-content/uploads/2024/07/Corporate-Bank-Account-Opening-in-Dubai.jpg`, `https://spartagconsultancy.com/wp-content/uploads/2024/07/Company-formation-in-dubai-free-zones.gif`, `https://spartagconsultancy.com/wp-content/uploads/2024/07/PRO.jpg`, `https://spartagconsultancy.com/wp-content/uploads/2024/07/Mainland.jpg`, `https://spartagconsultancy.com/wp-content/uploads/2024/07/offshore.jpg`.
- External links: none beyond shared shell links.

## Gaps and unmapped source content

- There is no dedicated legacy Packages page. Package prices and inclusions appear only on `home.md`; they need verification before use.
- The old services overview (`uae-company-formation-services.md`) spans several services rather than one service slug. Its copy can inform the `/services` index and relevant detail pages, but should not be forced into one service page.
- The old Blog archive contains article previews. Three separate source articles are present, but their candidate slugs do not match the current sample post slugs in [content/blog.ts](../content/blog.ts); no exact post-content migration is represented by that file.
- Current Privacy and Terms routes have no source text among these 16 files.
- The About source contains general company claims but no verified leadership names, role biographies, or approved portrait references. Careers has generic recruitment text but no listed openings or role descriptions.
- The FAQ source is a flat list, not grouped by category. It includes a number of banking and eligibility claims that need review before any answer is carried forward.
- The new About principles, Careers values, FAQ category structure, and consolidated five-step process do not have direct equivalent source sections. Treat their current wording as sample, not migrated copy.
- The three current blog article bodies and slugs are sample content, not direct migrations of the legacy articles. The source articles need their own approved destinations/content decisions.
- `home.md` includes testimonial text and names, but this inventory cannot verify whether those are approved client testimonials. Confirm authorization and attribution before reuse.
- Template-form output (field labels, FormCraft navigation, and plugin attribution) is not editorial copy. The old contact and careers pages do not provide current form consent wording or privacy language.
- The separate company-registration page contains a two-day promise and a form. Treat it as unverified sales copy, not a confirmed service process.

## Client verification flags

- **Contact details:** confirm the repeated UAE phone number, `info@spartagconsultancy.com`, full office address, map pin, social handles, and the personal LinkedIn profile. The contact file also has a differently capitalized email address.
- **Dates:** the three visible blog dates are July 17, 2024. The footer says © 2024. Confirm whether these dates are publication dates and whether any content was updated since.
- **Prices and offers:** `home.md` lists AED 5,750, AED 12,500, AED 11,990, and AED 19,999; it also labels two offers “Limited Time” and mentions lifetime/free visas. The FAQ lists bank-account charges of AED 2,000–5,000. Confirm whether any remain current.
- **Timing and eligibility:** claims include company setup within two days, formation within four working days after authority approval, bank-account setup in 14 working days, and shareholder age ranges of 21–70. Confirm applicability and current requirements.
- **Tax, ownership, and regulatory claims:** pages make broad statements about 0% tax/withholding, 100% foreign ownership and profit repatriation, licensing, approvals, offshore structures, government access, and bank outcomes. These require client and qualified legal/tax review.
- **Experience and status claims:** “24/7 Support,” 850+ clients, 40+ completed clients, 19+ staff, “thousands” served, “certified” staff, and “registered agents” appear in the source. Verify figures and credentials.
- **Testimonials and comments:** `home.md` names Mohit Joshy, Igor Rastumkhanov, and Ankit Sethiya. Blog comment sections contain unrelated promotional/spam links and commenter avatars; do not treat these as client reviews or approved assets without confirmation.
- **Identity consistency:** titles/content alternate among Sparta Consultancy, Sparta Galaxy, Sparta Galaxy Management Consultancies, “Galexi,” and Sparta Galaxy Management Consultancy FZ LLC. Confirm the legal and public-facing company names.
- **Suspect external content:** the A–Z article and company-bank-account article contain unrelated comment links; the A–Z article also has a nested redirect URL. The Blog archive includes an offshore setup reference that should be reviewed. FormCraft and shtheme/advisol links appear to be plugin/theme artifacts, not client destinations.
