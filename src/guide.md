# Loomify theme guide

Loomify is a Shopify theme for slow-fashion and small-batch clothing labels. Its look comes from the paperwork of a small workroom: **tickets** (short ruled blocks of facts such as cloth, mill, maker and batch) and **the margin** (a narrow left rail with numbered section titles and image captions). This guide explains how to set up the theme, what every section does, and exactly which product data to create so the tickets fill in.

Contents

1. Getting started
2. Theme settings
3. Header, menus and footer
4. Homepage and page sections
5. Product page
6. Product data: metafields, metaobjects and tags
7. Collection, search and Journal pages
8. Bag and cart
9. Customer accounts
10. Page templates
11. Troubleshooting and FAQ

---

## 1. Getting started

### Installing the theme

1. In your Shopify admin, go to **Online Store > Themes**.
2. Add Loomify from the Theme Store (or upload the theme file), then click **Customize** to open the theme editor.
3. When you are happy with it, click **Publish**.

Loomify has one style preset, **Loomify**: an unbleached ground, near-black ink and an indigo dye colour, set in a serif display font, a plain sans-serif text font and a monospace "ticket" font. You can change all of it in **Theme settings**.

### How the theme is laid out

- **Chapters.** Every section is a numbered chapter. From 1100px wide, the number and a short title (the **Rail title** setting on each section) sit in the margin rail on the left. On smaller screens the rail folds into a **running head**, one thin line at the top of the section ("02 — Materials"). Numbers update by themselves when you reorder sections.
- **Hairline rules** separate chapters instead of coloured bands.
- **Tickets** show product facts. Any fact you leave empty is simply left out, so a ticket with only one or two facts still looks finished.
- **Plates** are editorial images with a numbered caption ("Plate 03 — Worn in the workroom").

Every section has its own **Color scheme**, **Top padding** and **Bottom padding** settings.

### What to set up first

1. **Theme settings > Logo and favicon**: your logo, and the **Store ticket** facts (**Made in**, **Founded**).
2. **Theme settings > Store contact**: email, phone and opening hours.
3. **Online Store > Navigation**: your main menu and footer menus (section 3).
4. **Settings > Custom data**: the product metafields and metaobjects in section 6, then connect them in the product template.
5. Product **tags** for cards and the bag (section 6.9).

---

## 2. Theme settings

Open the theme editor and click the gear icon (**Theme settings**).

### Logo and favicon
- **Logo**: used on the password and gift card pages. The header has its own logo setting.
- **Favicon**: square, at least 32 × 32px.
- **Store ticket: Made in** and **Founded**: shown in the footer's store ticket and at the foot of the mobile menu.

### Colors
Loomify uses Shopify colour schemes. It ships with four:

| Scheme | Use |
|---|---|
| Ground | The page background (default for most sections) |
| Ground deep | A slightly darker surface for tickets, panels and drawers |
| Ink-inverted | Light text on near-black, for a single dark chapter |
| Dye | Light text on indigo |

Each scheme has background, text, secondary text, rule, field border, link/accent, button and sale/success colours. Every pair in the default schemes meets WCAG AA contrast. If you change a colour, check that text stays readable (at least 4.5:1 for body text). Status (Sold out, Sale) is always written in words, never shown by colour alone.

### Typography
Three fonts, all from Shopify's font library:

- **Display font**: headings, product titles and pull quotes (default Newsreader). Never set in bold; size and space make the hierarchy.
- **Text font**: body copy, navigation, buttons and forms (default Work Sans).
- **Ticket font**: tickets, the margin rail, captions, prices, sizes and other small labels (default IBM Plex Mono). Use a monospace font.

### Layout
- **Maximum page width** (default 1440px).
- **Button corner radius** and **Form field corner radius** (default 0, square). Images and tickets always stay square.
- **Reveal sections on scroll**: rules draw in and content fades in. Always off for visitors who prefer reduced motion.

### Margin and rules
- **Show the margin rail**: when off, every chapter uses the running head at all widths.
- **Show plate captions**: the numbered captions under editorial images.
- **Show hairline rules**: the rule that opens each chapter.
- **Show stitch lines**: the dashed "tear-off" edge at the foot of tickets and the cart summary.

### Product cards
- **Color option names** (default "Color, Colour") and **Size option names** (default "Size"): options with these names show as swatches and as size letters. Shopify swatches on option values always win.
- **Swatch colors**: one colour per line, written as `Name: #hex` (such as `Camel: #B98A55`). Used by swatches on cards, the product page and the filters when a colour has no Shopify swatch. Names are matched without regard to capitals or spacing. The default list covers common clothing colours (Black, Ivory, Sand, Camel, Stone, Olive, Sage, Charcoal, Navy, Indigo and others). A name that isn't listed is read as a web colour, and names that aren't web colours get a plain fill.
- **Show "New" for**: days after publishing (0 turns it off).
- **Show "Last N" at or under**: shown only when every variant tracks stock and doesn't sell beyond it.

### Made to order
- **Default lead time** (default "3–4 weeks"): used when a product has no lead time of its own. A whole number counts as days ("21" shows "about 3 weeks"); text shows as written.

### Cart
- **After adding to cart**: open the bag drawer, or show a notice.
- **Free-shipping threshold**: in your store currency; 0 hides the bar. Hidden for shoppers paying in another currency. Set the same amount on your real shipping rate in **Settings > Shipping and delivery**.
- **Show when it ships**: the lead-time summary above checkout (section 8).
- **Made to go with**: a fallback **Collection** and **Heading** for the one-item suggestion in the bag.
- **Show order note** and **Empty bag collections** (up to three).

### Store contact and Social media
Email, phone and opening hours (used by the store ticket and contact page), and links to Instagram, Facebook, TikTok, Pinterest, YouTube and X. Leave a field empty to hide it.

---

## 3. Header, menus and footer

### Menus
Create menus in **Online Store > Navigation** (or **Content > Menus**). Nest links up to three levels by dragging a link under another.

### Header (masthead)
The header has two lines:

- **Top line** (768px and up), in the ticket font: a short **Note** (such as a season or batch), the country and language selectors, and the account entry. With **Sticky header** on, this line scrolls away and the main line stays.
- **Main line**: the logo in the margin, then the menu, then **Search** and **Bag** as words. Below 1100px: Menu, logo, and Search and Bag as icons.

**Contents pages (mega menu).** A top-level menu item with sub-links opens a contents page: its links as a numbered list, third-level links under each, and the image of the link being pointed at (from the linked collection or product) with a caption. Turn the images off with **Show images in contents pages**.

**Mobile menu.** A full-screen contents sheet: numbered items, sub-levels that slide in, and the store ticket, account entry and country/language at the foot. Settings: **Show search field**, **Show country/region selector**, **Show language selector**.

Other settings: **Logo image**, **Logo width**, **Logo width on smaller screens**, **Show search**, **Show live search results**, **Show cart**, **Show account entry**, **Customer account menu** (section 9).

### Announcement bar
One line in the ticket font. Add up to six **Announcement** blocks (**Text**, **Link**).
- **Rotate messages one at a time** (off by default: all messages sit on one line) and **Time per message**. A Pause button shows; rotation never runs for visitors who prefer reduced motion.
- **Let visitors dismiss the bar**: stays hidden for that visitor until you change the messages.

### Footer (colophon)
- **Link columns**: up to three, each a **Menu** with an optional **Heading** and up to four extra links.
- **Commitment** blocks: up to four short points under the columns (off in the default footer).
- **Show store ticket**: Made in, Founded and Contact from Theme settings.
- **Show newsletter signup** with a one-sentence **Sentence**. Subscribers are added to your customer list with the tag "newsletter".
- **Show social links** (listed under "Elsewhere"), **Show typefaces** (names the three fonts, like a book's colophon), **Legal links menu** (empty: your store policies), **Show payment icons**, country/language selectors, **Show "Powered by Shopify"**.

### Welcome popup
Off by default. Select **Welcome popup** in the theme editor's section list and turn on **Show the welcome popup**. Settings: frame label, heading, text, small print, button, **Only show on the homepage**, **Delay before opening**, **Days before showing again** (set 0 while testing), and **Open automatically in the theme editor**.

---

## 4. Homepage and page sections

The default homepage, in order: Folio hero, Index of pieces, Material study, Batch release, Plate, Letters, Journal excerpt. All of these can be added to any page template with **Add section**.

### Folio hero
The opening image at its natural shape, with the headline beside or below it, never on it.
- **Layout**: single image, two images side by side (diptych), or text only.
- **Image**, **Caption**, **Second image**, **Second caption**; **Headline**, **Heading**, **Text**; two links.
- **Use the heading as the page title**: makes the heading the page's main heading (use on page templates such as About).

### Index of pieces
Your products as a ruled, numbered list (the **Index**) or as a grid.
- **Collection** (empty: all products), **Products to show**, **Show link to the collection**.
- **First view**: Index or grid. **Grid layout**: **Folio** (one large piece beside two stacked, alternating sides) or **Even** (a plain grid of 2 or 3). **Show Index switch** lets visitors switch; their choice is remembered while they browse.
- **Filter** blocks add text filters (a **Collection** and a **Label** each) above the list. **First filter label** names the main collection.
- Card settings: image ratio, second image on hover, colour swatches, available sizes, quick add.

In the Index, pointing at a row (or focusing it with the keyboard) shows the piece's image; on phones each row has a small thumbnail.

### Material study
A close-up of one cloth with its ticket and two or three pieces made from it.
- **Close-up image**, **Caption**, **Image position**.
- **Cloth name**, **Text**, and the ticket: **Ticket head**, **Composition**, **Weight**, **Mill**, **Origin**, **Finish**. Empty rows are left out.
- **Heading** and **Pieces** (choose up to three products), plus a link.

### Batch release
When the next batch arrives: a ticket (batch, date, number of pieces, cloth), a short note, an optional plate and an email field.
- **Release date** (YYYY-MM-DD, or connect a Date metafield) or **Date as shown** (words, such as "Late March"). A date that has passed is hidden.
- **Show days to go**: a count of whole days, off by default. There is never a ticking clock.
- **Show email field**, **Text**, **Customer tag** (default "batch-notify"): signups join your customer list with the "newsletter" tag and this tag. Use a new tag for each batch so you can email just those customers.
- **Follow a sold-out piece**: see section 5.6.

### Plate
An editorial image with numbered marks and a matching key that says what is worn.
- **Image**, **Caption**, **Key** (beside or below the image).
- **Mark** blocks: **Product** (optional), **Label**, **Note** ("Overshirt, size M on 178 cm") and its position (**from the left**, **from the top**, in %). The key is readable without hovering and works with a keyboard.

### Letters
Customer notes set as letters: the letter, first name, piece, "Worn since 2023". **Show stars** is off by default. Leave the name empty to sign a letter without one: the signature then starts with the next detail.

### Journal excerpt
The latest posts from a **Blog**: one large, two listed. **Show dates**, **Link label**.

### Colophon newsletter
One sentence and an email field in a ruled frame. **Frame label**, **Sentence**, **Text**. Signups are tagged "newsletter".

### Departments
Your departments (collections) as a numbered list with a caption and piece count; the image previews on hover. Add a **Department** block per collection (**Collection**, **Title**, **Caption**, **Image**, **Link**).

### Commitments
Your promises as a numbered list (delivery, returns, repairs). **Layout**: list or columns. Each **Commitment** has a **Title**, **Text** and an optional icon (none by default).

### Video
A hosted video or a YouTube/Vimeo link with a cover image and caption. **Width**, **Aspect ratio**, a button. The video plays only when a visitor presses play; it never starts by itself.

### Contact form, FAQ, Measuring guide and Page
- **Contact form**: form heading, optional phone and order number fields, and **Store detail**, **Store email**, **Store phone** and **Opening hours** blocks for the page ticket beside it.
- **FAQ**: **Question** and **Group heading** blocks; **Layout**; **Open the first question**; **Add FAQ data for search engines**.
- **Measuring guide**: **Measuring step** blocks, a fit note and a drawing with a caption (used by the Size guide template).
- **Page**: the page's own title and content, with **Content width** and **Show breadcrumbs**.

---

## 5. Product page

The product page has a buy box beside the gallery, then numbered chapters (Story, Cloth, Fit, Care, Complete the look) with a contents list. Select the **Product information** section in the theme editor to change it.

**Product templates.** Choose one per product under **Theme template** on the product's page in the admin:
- **Default product**: for clothing. Its size guide opens your `size-guide` page.
- **accessories**: for belts and other pieces that aren't sized by chest, waist and hips. It is laid out like the default, but its size guide opens the page with the handle `accessories-size-guide`. Create that page in **Online Store > Pages** (title "Accessories size guide") with your size table in its content, written in the editor or pasted as HTML. Until the page exists, these products show no size guide link.

Each template keeps its own sections and settings, so a change made in the theme editor to one doesn't carry over to the other.

### 5.1 Section settings
- **Material metafield** and **Care metafield**: the namespace and key of your Material and Care metafields, such as `custom.material` and `custom.care` (the defaults). If yours use those names there's nothing to change; empty a field to turn that feature off (sections 6.2 and 6.5).
- **Gallery layout**, **Media shape**, **Show plate captions**, **Zoom images on hover**, **Open images in full screen on click**.
- **Show breadcrumbs**, **Keep product information in view while scrolling**, **Show contents list**, **Show sticky add bar on phones**.
- **Offer back-in-stock alerts**: a "Notify me" button on sold-out variants. Requests reach your store email through the contact form; restock emails are not sent automatically.

### 5.2 Buy box blocks
| Block | What it shows |
|---|---|
| Title | Product title, optional vendor |
| Rating | Stars from your reviews app |
| Price | Price in the ticket font, optional SKU and tax/shipping note |
| Product ticket | The full ticket: cloth, mill, maker, origin, two extra fields and the lead time, with piece and batch numbers (section 5.3) |
| Short description | A summary, or the start of the product description |
| Variant picker | Swatches and size letters, with the size guide and Measurements links |
| Fit note | Fit, model height and the size the model wears |
| Lead time | In stock, made to order or sold out (section 5.4) |
| Batch tally | Pieces left in the batch as a row of strokes (section 6.4) |
| Buy buttons | Quantity, Add to bag, dynamic checkout |
| Info lines, Collapsible row, Text, Share | Extra content |
| Apps | App blocks |

### 5.3 Product ticket
Connect each field to a metafield with the **Connect dynamic source** button:
- **Piece number** ("No. 014", in the margin), **Batch** ("Batch 03"), **Pieces in the batch** (also used by the batch tally).
- **Cloth**, **Mill**, **Made by**, **Origin**, two extra label/value pairs.
- **Show lead time** adds the lead time row; **Stitch line at the foot**.
- **Repeat piece and batch on the ticket**: they already show in the margin.

Empty fields are left out. With nothing connected, the ticket still shows the cloth from tags or the Fabric metafield, the origin and batch from tags, and the lead time.

### 5.4 Lead time
Comes only from real inventory:
- **In stock**: the variant can be bought from stock.
- **Made to order**: the variant tracks stock, is at zero, and has **Continue selling when out of stock** on. Shows "Made to order, ships in about 3 weeks".
- **Sold out**: the variant can't be bought. With a next batch date: "Sold out, next batch 20 March".

Settings: **Made-to-order lead time** (connect a product or variant metafield; falls back to a `lead:` tag, then **Theme settings > Made to order**), **Delivery note**, **Next batch date** (section 6.6).

The next batch date appears only in this lead line. The product ticket shows the batch and "Sold out" without repeating the date.

### 5.5 Chapters
- **Chapter: Story**: text, or the product description when empty.
- **Chapter: Cloth**: text and a cloth image with caption. With a Material connected, the cloth name opens the **Material lens**, a side panel with the material record.
- **Chapter: Fit**: text and the garment measurements table (section 6.3).
- **Chapter: Care**: text, the care label (section 6.5) and a **Repair request page** link.
- **Chapter: Complete the look**: **Products**: connect a product list metafield so each product has its own picks, or choose products for every product.
- **Chapter: Text**: any extra chapter.

Each chapter has a **Margin title** (also used in the contents list) and an optional **Heading**. Connect the text settings to metafields to vary them per product.

### 5.6 Next batch for a piece
The default product template includes a **Batch release** section with **Follow a sold-out piece** on. It shows only while the product is sold out and its next batch date is still ahead, with a ticket of the piece, its batch and cloth. Connect its **Release date** to the same Next batch metafield as the Lead time block.

In this mode the section has no email field: the buy box's **Notify me** button is the piece's only signup, so shoppers aren't asked twice. On other pages, choose the piece in **Piece**; it then reads the piece's `next:` tag.

### 5.7 Letters (reviews) and Related products
- **Letters** (product reviews): add **Review** blocks, or add your reviews app as an app block. A review with an empty **Author** shows no name line; replace the sample "Customer name" with a real first name or clear it. **Show review summary** uses Shopify's standard `reviews.rating` and `reviews.rating_count` metafields, which review apps fill in.
- **Related products**: Shopify's product recommendations, as an Index or grid.

---

## 6. Product data: metafields, metaobjects and tags

The theme never creates metafields and never assumes a fixed namespace or key. Create the definitions below in **Settings > Custom data**, then connect them in the theme editor with **Connect dynamic source**. The keys shown (such as `custom.batch`) are suggestions; any namespace and key works.

Test with a product that has no data at all: every ticket, table and panel hides its empty rows.

### 6.1 Summary

| Definition | Owner | Type | Connect to |
|---|---|---|---|
| Piece number | Product | Single line text | Product ticket > Piece number |
| Batch | Product | Single line text | Product ticket > Batch |
| Batch size | Product | Integer | Product ticket > Pieces in the batch |
| Cloth | Product | Single line text | Product ticket > Cloth |
| Mill | Product | Single line text | Product ticket > Mill |
| Made by | Product | Single line text | Product ticket > Made by |
| Origin | Product | Single line text | Product ticket > Origin |
| Lead time | Product or variant | Single line text or Integer (days) | Lead time > Made-to-order lead time |
| Next batch | Product | Date | Lead time > Next batch date, and Batch release > Release date |
| Fit | Product | Single line text | Fit note > Fit |
| Model height | Product | Single line text | Fit note > Model height |
| Model size | Product | Single line text | Fit note > Size the model wears |
| Measurements | Product | Multi-line text | Chapter: Fit > Measurements |
| Material | Product | Metaobject (Material) | Product information > Material metafield (default `custom.material`) |
| Care | Product | Metaobject (Care) | Product information > Care metafield (default `custom.care`) |
| Complete the look | Product | Product, list of products | Chapter: Complete the look > Products |
| Size guide | Product | Page | Variant picker > Size guide page (optional, per product) |

Shopify's standard metafields used without setup: the category metafield **Fabric** (cloth fallback) and `reviews.rating` / `reviews.rating_count` (from review apps).

### 6.2 Material metaobject (Material record and lens)

Create a metaobject definition:

- **Name:** Material
- **Type (handle):** `material` (must be exactly this; the theme's Material setting asks for this type)
- **Access:** Storefronts on. Optional: turn on **Web pages** to give each material its own page (it uses the theme's Material page template).

Fields (keys must match exactly; any field can be left empty and its row hides):

| Field name | Key | Type |
|---|---|---|
| Name | `name` | Single line text (set it as the display name) |
| Texture | `texture` | File (images only) |
| Description | `description` | Multi-line text |
| Composition | `composition` | Single line text |
| Weight | `weight` | Single line text (for example "310 gsm") |
| Mill | `mill` | Single line text |
| Origin | `origin` | Single line text (for example "Prato, IT") |
| Certification | `certification` | Single line text (for example "GOTS") |
| Care | `care` | Multi-line text |
| Pieces in this cloth | `products` | Product, list of products |

**Pieces in this cloth:** Shopify themes can't look up which products point at a material, so list them here. The product being viewed is left out automatically.

Then create a **product metafield** **Material** of type **Metaobject**, one Material entry (for example `custom.material`), and make sure **Product information > Material metafield** holds its namespace and key. The default is `custom.material`, so with that name there's nothing to set. (Shopify only lets themes pick standard metaobject types in settings, so this one is named rather than picked.) The Cloth chapter then links to the Material lens, and the ticket uses the material's name when the Cloth field is empty.

### 6.3 Garment measurements (Fit chapter)

- Product metafield **Measurements**: Multi-line text. Connect it to **Chapter: Fit > Measurements**.
- One row per line, cells split by `|` (rows pasted from a spreadsheet keep their tabs, which also work). The first row holds the sizes; each row after it is one measurement:

  ```
  Size | S | M | L
  Chest | 54 | 57 | 60
  Length | 72 | 74 | 76
  ```

- Use the same size names as the product's size option, so the table can mark the size the shopper picked. The size picker then shows a **Measurements** link to the table.
- **Note under the table** (default "Garment measured flat, in centimetres.") says how and in which unit you measured.
- The table hides without a size row and at least one measurement row. Lines with one cell are skipped; a short row shows "–" in empty cells.

### 6.4 Batch tally

- **Batch size** (Integer) connected to **Product ticket > Pieces in the batch**, and optionally **Batch** (Single line text, "03") connected to **Product ticket > Batch**.
- Turn on **Track quantity** for every variant. The tally reads `BATCH 03 · ||||||||···· 41 of 60 left` from real stock.
- It hides when any variant is untracked, when no batch size is set, or when stock is larger than the batch size.
- The **Batch tally** block is in the default product template.

### 6.5 Care metaobject (Care chapter and Material lens)

Create a metaobject definition:

- **Name:** Care
- **Type (handle):** `care` (must be exactly this)
- **Access:** Storefronts on

| Field name | Key | Type |
|---|---|---|
| Name | `name` | Single line text (display name, such as "Washed linen"; not shown on the store) |
| Wash | `wash` | Single line text ("Cool wash, 30°C, inside out") |
| Dry | `dry` | Single line text ("Dry flat, out of the sun") |
| Iron | `iron` | Single line text ("Warm iron while damp") |
| Notes | `notes` | Multi-line text (storing, mending) |

One Care entry can serve many products. Create a **product metafield** **Care** of type **Metaobject**, one Care entry (for example `custom.care`), and make sure **Product information > Care metafield** holds its namespace and key (default `custom.care`). The Care chapter shows the care label after your chapter text. When the product also has a Material, the Material lens shows the product's care label instead of the material's care text.

**Repair request link:** in **Chapter: Care**, set **Repair request page** to your contact page and, if you like, the **Link text**. The link opens the contact form with "Repair request: <piece name>" already started, and the piece's name arrives in a "Piece to repair" field. It shows only when the Care chapter has care details or text.

### 6.6 Next batch (sold-out pieces)

- Product metafield **Next batch**: Date (for example `custom.next_batch`). Connect it to **Lead time > Next batch date**.
- A sold-out piece then reads "Sold out, next batch 20 March" in the lead line (with the year when it isn't this year). The product ticket shows the batch and "Sold out" without repeating the date.
- Connect the same metafield to the product template's **Batch release** section **Release date** (section 5.6).
- Cards, search results, Index rows and the bag use a `next:` tag instead (section 6.9).
- A date that has passed is hidden everywhere. Words ("Late spring") always show as written, so remove the tag once the batch is in.

### 6.7 Fit note and lead time

- **Fit note** block: **Fit** ("Relaxed through the body. Size down for a closer fit."), **Model height** ("183 cm"), **Size the model wears**. Connect each to a metafield; empty lines hide.
- **Lead time** block: **Made-to-order lead time**, a product or variant metafield (a variant metafield lets each size have its own). A whole number counts as days; text such as "3–4 weeks" shows as written.

When a made-to-order piece goes in the bag, the theme records its lead time on the order line as a hidden property, `_lead_time`. Shopify hides properties that start with an underscore from customers; you see it in the order in your admin.

### 6.8 Complete the look

Create a product metafield **Complete the look** of type **Product, list of products** and connect **Chapter: Complete the look > Products** to it. Choose the picks on each product. The chapter hides when a product has none.

### 6.9 Product facts from tags (cards, bag and search results)

Shopify themes can't read a dynamic source for every product in a list, so product cards, Index rows, bag lines and search results read a few facts from **product tags**. Add them in the product's **Tags** field. The part before the colon ignores capitals, and the space after it is optional.

| Tag | Shows | Example |
|---|---|---|
| `cloth:` | The cloth in the card ticket | `cloth:Organic cotton twill` |
| `origin:` | "Made in …" | `origin:Porto, PT` |
| `batch:` | The batch number | `batch:03` |
| `lead:` | Made-to-order lead time (days, or text as written) | `lead:21` or `lead:3–4 weeks` |
| `next:` | When the next batch is due, on sold-out pieces (a past date is hidden) | `next:2027-03-20` or `next:March` |

**Where the cloth comes from, in order:**

1. On the product page only: **Product ticket > Cloth** (usually a metafield), then the name of the connected **Material**.
2. Everywhere: a `cloth:` tag.
3. Everywhere: Shopify's standard category metafield **Fabric** (in the product's **Category metafields**). The theme shows the first two names, such as "Cotton, Linen".

With none of these, the cloth is left out. A `cloth:` tag wins over Fabric, so you can be more precise ("Organic cotton twill" instead of "Cotton"). On the product page, the ticket's Origin and Batch also fall back to the `origin:` and `batch:` tags, and the lead time to the `lead:` tag.

**Status words** on cards (Sold out, Made to order, Last 3, Sale, New) come from real inventory, prices and publish dates, never from tags. There is no fake urgency.

---

## 7. Collection, search and Journal pages

### Collection page
- The title, collection number and piece count sit in the margin; the description reads as a short essay. **Show collection image** adds the image below the title as a captioned plate (no banner by default).
- **Toolbar**: piece count, Filter, Sort and the **Index / Folio** switch (it reads **Index / Even** when the grid layout is Even) on one ruled line. On phones it takes two lines: the count and Filter, then Sort with the switch at the end.
- **Grid layout**: **Folio** (default) or **Even** (**pieces per row on desktop**: 2 or 3). **Show Index switch** and **First view** control the Index.
- **Filters** open in a drawer at every size. Choose and order them in Shopify's **Search & Discovery** app; colour filters show as swatches; active filters show as removable tags. **Open filter groups by default**, **Enable sorting**.
- **Products per page**; more load with **Load more**.
- **Empty collection**: a ticket reading "Nothing in this batch yet", linking to the page set in **Link** (empty: the Journal).
- Card settings: image ratio, card ticket, second image, swatches, sizes, quick add.

### All collections
The **Collections list** section lists every collection as a numbered Index with the start of its description and piece count. **Collections per page**, **Show the start of each description**, **Show product count**, **Show breadcrumbs**.

### Search
- The search page has **Pieces / Journal / Pages** tabs, the same Index/Folio views and filters as collections, and **Popular searches** for the no-results ticket.
- **Live search** (header > **Show live search results**) shows suggestions, pieces and Journal entries in a sheet as visitors type.

### Journal (blog and blog posts)
- **Blog posts**: **Show the latest entry as a plate**, topic filter (from article tags), thumbnails, reading time, author.
- **Blog post**: date, author, reading time, tags, share links, previous/next, featured image with caption, a **Pieces** list of products mentioned, and related articles.
- **Images in the margin:** from 1100px, an image on its own line breaks out wider with its caption in the rail. An image you **align left** in the editor moves into the rail as a side image. Put it in its own paragraph (the whole paragraph moves). Small portrait images work best (the rail is about 200px wide). Turn this off with **Move left-aligned images into the rail**.

---

## 8. Bag and cart

- **Bag drawer** (or a notice, see Theme settings > Cart). Each line shows a one-line cart ticket: when it ships and where it was made.
- **Free-shipping progress** at the top.
- **When it ships**: above checkout, "2 pieces ship now · 1 piece ships around 20 March", from inventory and lead times. Turn off with **Show when it ships**.
- **Made to go with**: one suggestion for the first item, from Shopify's **Search & Discovery** complementary products, else the fallback collection.
- **Order note** and an empty-bag list of up to three collections.
- The **Cart** page has the same lines and summary, with **Show upsell row**.

The order itself is Shopify's. Lines that were made to order carry `_lead_time` (section 6.7).

---

## 9. Customer accounts

Sign-in and the account pages (orders, addresses, profile) are hosted by Shopify's customer accounts, not the theme. Turn them on in **Settings > Customer accounts**.

The theme adds Shopify's account button to the header: in the top line on larger screens, beside Search and Bag on phones, and at the foot of the mobile menu. It shows only when customer accounts are on.
- **Show account entry** (Header section, on by default).
- **Customer account menu**: the links in the account sheet. Uses Shopify's "Customer account main menu" by default.

---

## 10. Page templates

When editing a page in **Online Store > Pages**, choose a **Theme template**:

| Template | Sections |
|---|---|
| Default page | Page |
| About | Folio hero, page text, Commitments, Material study |
| Contact | Contact form with the store ticket, FAQ |
| FAQ | FAQ |
| Size guide | Page, Measuring guide |
| Lookbook | Page, three Plates, Colophon newsletter |
| New arrivals | Page, Index of pieces, Departments, Colophon newsletter |
| Sale | Page, Index of pieces, Departments, Commitments, Colophon newsletter |
| Terms & conditions | Page |

Choose the collection for **Index of pieces** on New arrivals and Sale in the theme editor. Product templates (Default product and accessories) are described in section 5. Also included: the 404 page (a search field and up to three collections), the password page (with an opening date and notify form) and the gift card page (with QR code and Apple Wallet). For materials with **Web pages** on, the **Material page** template lists the material's record and pieces.

---

## 11. Troubleshooting and FAQ

**A ticket row is missing.**
Rows with no value are hidden. On the product page, check the block setting is connected to a metafield and the product has a value. On cards, check the tag spelling (`cloth:`, `origin:`, `batch:`, `lead:`, `next:`).

**The batch tally doesn't show.**
Every variant must track quantity, **Pieces in the batch** must be connected and set, and stock must not be larger than the batch size.

**"Made to order" never shows.**
The variant must track quantity, be at zero or below, and have **Continue selling when out of stock** on.

**The next batch date doesn't show.**
Dates that have passed are hidden. Use YYYY-MM-DD in the Date metafield or the `next:` tag.

**The Next batch for a piece section doesn't show.**
It shows only while the product is sold out and its next batch date is still ahead. In the theme editor it shows a short note instead.

**The Material lens or care label is empty.**
Check that **Product information > Material metafield** and **Care metafield** hold your metafields' exact namespace and key (such as `custom.material`), that the metafield's type is a single Metaobject reference, that the metaobject's field keys match the tables in section 6, and that **Storefronts** access is on.

**Why are my colours showing as plain buttons instead of swatches?**
The option name must match **Color option names** in **Theme settings > Product cards**, or use Shopify swatches on the option values.

**A colour shows the wrong shade, or a plain fill.**
Give the colour a Shopify swatch on the option value, or add a line for it to **Swatch colors** in **Theme settings > Product cards** (such as `Rust: #9A4A2B`). Without either, the theme reads the name as a web colour, which works for names like Navy or Olive but gives the wrong shade for Brown (a red-brown), and other names get a plain fill.

**The size guide link isn't showing.**
The product needs a size option matching **Size option names**, and the Variant picker needs **Show size guide** on and a page chosen.

**A product shows the wrong size guide (for example a belt showing chest and hips).**
The size guide pop-up shows the content of the page chosen in **Variant picker > Size guide page**, and that setting applies to every product using the template. To give some products their own guide, either create a **Size guide** product metafield (type Page, section 6), connect the setting to it and choose a page per product, or assign those products their own product template with a different page or **Show size guide** off. The theme includes one for this: **accessories** (section 5). For exact per-product sizes, fill the **Measurements** metafield instead.

**Quick add isn't showing on some products.**
Quick add works for products whose options are colour and/or size. Others link to their product page. Sold-out products have no quick add.

**The free-shipping bar is not showing.**
The threshold must be above 0, the bag must contain an item that ships, and the shopper must be paying in your store's main currency.

**Where do back-in-stock and batch signups go?**
"Notify me" requests reach your store email through the contact form. Batch release and newsletter signups join your customer list with their tags ("newsletter", plus the section's **Customer tag**). Restock emails aren't sent automatically.

**How do I turn off the margin rail or stitch lines?**
**Theme settings > Margin and rules**. With the rail off, each chapter keeps its running head.

**Is there any countdown or "only N left" pressure?**
Only from real data: "Last N" from tracked stock, and an optional days-only countdown in Batch release (off by default).
