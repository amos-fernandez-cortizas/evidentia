# Evidentia

Web application for our startup and its product, Audit-in-a-Box.

Evidentia is a fictional startup that we created for Practical Work II.
The web is published with GitHub Pages here:
https://amos-fernandez-cortizas.github.io/evidentia/

Repository: https://github.com/amos-fernandez-cortizas/evidentia

## Product Design

Audit-in-a-Box is a service for small companies and fintechs in Europe.
The idea is simple. A normal security audit is expensive and it is made
for big companies, so many small companies never do one. But the problems
are normally small things, for example an expired certificate or an old
TLS version that is still active.

Our product checks the domains of the customer in a continuous way. It
checks the TLS versions, the cipher suites and the certificates, and it
says what is wrong in normal words, not only in technical words. Then the
customer can download a proof of the audit with the date, related with
GDPR Article 32 and eIDAS. This is useful when a bank or a big client
asks them for security documents.

We made three plans because not all the companies have the same size:

- **Starter:** 49 EUR/month, up to 5 domains.
- **Growth:** 119 EUR/month, up to 25 domains.
- **Scale:** 249 EUR/month, up to 100 domains.

In the product page there is also a small calculator. The user writes
how many domains he has and the page recommends one plan.

For the design of the web we wanted all the pages to look like the same
company, so we use the same header, the same menu and the same colours
in all of them. The structure of the repository is this:

- `index.html` and `404.html` in the root.
- `public/` with the other pages (product, about, team, blog, partners,
  contact, FAQ and the page of each member).
- `css/global.css` with the styles of all the pages.
- `js/` with the JavaScript.
- `images/` with our photos and `docs/` with our CVs in PDF.

Sitemap of the web:

- Home (`index.html`)
  - Product (`public/product.html`)
  - About (`public/about.html`)
  - Team (`public/team.html`) and the page of each member
  - Blog (`public/blog.html`)
  - Partners (`public/partners.html`)
  - Contact (`public/contact.html`)
  - FAQ and legal (`public/faq.html`)
- Error page (`404.html`)

## Role Assignment Criteria
| Amós Fernández Cortizas | CEO | He took the initiative from the start, proposing how to organise the project and divide the work, which shows the leadership and vision this role requires.  |
| Alejandro Gragera Garcés | CPO | [reason] |
| Jorge Enrique Lara Tondorf | CTO | He is responsible for the technological direction of Evidentia. He focuses on software development, technical architecture and the implementation of the Audit-in-a-Box platform. His interest in technology and computer systems makes him suitable for leading the technical development of the project. |
| Luis Lajos Baena | CFO | He is in charge of the money part of the company, the financial planning and the prices of the plans. He is organised and responsible, so this role fits him. |
| Nelson Odilon Campos Silvera | COO and Lead Designer | [reason] |
| Victor Horcajo Perea | CMO | He is very sociable and enjoys marketing, a subject he has a good grasp of, which makes him well suited to promoting the brand and attracting customers. |

We assigned the roles according to each member's skills and interests,
while keeping the workload balanced across the team.

## Technologies Used
- **HTML:** structure and content of the pages.
- **CSS:** a shared stylesheet (`css/global.css`) for colours and fonts.
- **Home page design:** header with navigation, hero section and cards,
  using CSS variables, flexbox and grid.
- **AI assistant (Claude):** help with the design, CSS and troubleshooting.
- **JavaScript:** validates the contact form in the browser and shows feedback. No data is stored or sent.
- **JavaScript in `js/main.js`:** the menu for mobile, the FAQ questions,
  the filters of the blog and the calculator of the product page.
- **Git and GitHub:** to work together in the same repository, each one
  with his own commits.
- **GitHub Pages:** to publish the web from the `main` branch.

We did not use any framework because with only HTML, CSS and JavaScript
all the members of the group can read the code and explain it.

## Partner Selection

We chose real companies that work in the same sector as our product.
They are not real partners of Evidentia because our startup is fictional,
but they are companies that our customers would probably use together
with Audit-in-a-Box.

- **Cloudflare:** many small companies have their web and their TLS
  configuration there.
- **DigiCert:** it is one of the biggest companies of digital
  certificates, and the certificates are a big part of our product.
- **Let's Encrypt:** it gives free certificates to a lot of webs, so our
  checks of expiration dates are made thinking in certificates like
  these.
- **Qualys:** it is known for SSL Labs and for security tests. It is
  more for big companies, and we want to do something similar but
  cheaper and easier.
- **Tenable:** it does vulnerability scanning for big organisations, so
  it is complementary to what we do.

In the partners page we put the link to the official web of each company.

## Description of Our Team Work
- Created `index.html`, the first version of our home page.
- Added links to the member pages in `public/team.html`.
- Improved the design of the home page and the global stylesheet.
- Created and edited the `public/product.html`.
- Edited and upgraded the `public/team.html`.
- Added a custom `404.html` page for broken or non-existent links.
- Added `.gitignore` to keep system and editor files out of the repository.
- Developed and upgraded member pages.

The work of Jorge (CTO) in the project was mainly the technical part:

- He organised the structure of the repository and the publication of
  the web with GitHub Pages.
- He made the global stylesheet `css/global.css` with the colours, the
  header, the cards, the organigram and the design for mobile.
- He made `js/main.js` with the mobile menu, the FAQ, the filters of
  the blog and the calculator of prices.
- He created the about page (`public/about.html`) with the mission, the
  vision and the story of the startup.
- He upgraded the team page with the organigram and the role of each
  member.
- He created the blog page with the news and the filters by category.
- He created the partners page with the companies of our sector.
- He made his own member page with his biography, his work as CTO, two
  real photos and his CV in PDF.
- He added the prices and the calculator to the product page.
- He revised all the links of the web and fixed the ones that were
  broken, for example the links of the footer of the home page and the
  photos that had `.jpg` instead of `.jpeg`.
- He helped with the Git part when there were problems with the pushes
  and the merges between the members of the group.

## Problems During the Development
- **404 error on the Team page:** `team.html` was in `public/public/`.
  We moved it to `public/`.
- **Rejected push:** the remote had changes we did not have locally. We
  merged them with `git pull --no-rebase` before pushing.
- **Terminal blocked after a merge:** after doing `git pull` the
  terminal did not respond and we thought it was an error of GitHub. In
  reality it was Vim open with the message of the merge, and we had to
  save and exit with `:wq`.
- **Broken links:** in the revision of the web we found links in the
  footer of the home page that went to `faq.html` and `contact.html`
  without the `public/` folder, and photos linked as `.jpg` when the
  files were `.jpeg`. We fixed them and checked all the links again.
- **Roles not equal in all the pages:** the organigram said one role
  and the cards of the team page said another thing. We put the same
  roles in the two places.

## Conclusions

With this project we learned how a web of a real startup is made. It is
not only the home page. You also need a product page with prices that
the customer understands fast, a team page where it is clear who does
what, and the contact and legal pages to look like a serious company.

In the technical part we learned to make a web with many pages using
only one stylesheet for all of them, and to add small things with
JavaScript without a backend, like the validation of the form or the
calculator of prices. For us the most difficult part was not the code,
it was working six people in the same repository without deleting the
work of the others. At the end the web is published and working, and
the history of commits shows how we built it little by little.
