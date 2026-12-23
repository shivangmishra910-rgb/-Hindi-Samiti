# हिन्दी समिति | MITS ग्वालियर — Official Website

Website of **Hindi Samiti**, the Hindi literary club of **Madhav Institute of Technology & Science (MITS), Gwalior**.
Plain HTML, CSS and JavaScript. No npm, no build step, no dependencies.

## Pages (all inside `index.html`)

| Page | Link | What it has |
|---|---|---|
| Home | `index.html` | Word of the day, upcoming event card, latest works (filter + sort), short About |
| Events | `index.html#events` | Rotating event posters, registration button, gallery of past events (स्मृति-पटल) |
| About | `index.html#aboutus` | Story, activities, faculty coordinator, coordinators, core team (हमारा परिवार) |

## Folder structure

```
hindi-samiti-website/
├── index.html          # all pages / sections
├── css/style.css       # all styles (dark + light theme)
├── js/main.js          # word of the day, filters, gallery, page switching, theme
├── assets/images/      # logo.png and event photos
├── README.md
├── .gitignore
└── .nojekyll           # tells GitHub Pages to serve files as they are
```

## Run locally in VS Code

**Option A: easiest**
1. Install the **Live Server** extension in VS Code.
2. Open the folder `hindi-samiti-website` (File → Open Folder).
3. Right-click `index.html` → **Open with Live Server**.

**Option B: Python (if installed)**
```bash
cd hindi-samiti-website
python -m http.server 8000
```
Then open <http://localhost:8000> in your browser.

(Double-clicking `index.html` also works. Fonts need internet.)

## Put it online with GitHub Pages (free public link)

1. Create a GitHub account → **New repository** → name it e.g. `hindi-samiti` → **Public** → Create.
2. Upload the **contents** of this folder (`index.html`, `css`, `js`, `assets`, `README.md`, `.gitignore`, `.nojekyll`) with **Add file → Upload files** → **Commit changes**.
   Or with git:
   ```bash
   cd hindi-samiti-website
   git init
   git add .
   git commit -m "Hindi Samiti website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/hindi-samiti.git
   git push -u origin main
   ```
3. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Wait 1 to 2 minutes. Your public link will be:

   `https://<your-username>.github.io/hindi-samiti/`

5. Share this link with club members and put it in your Google Form / Instagram bio.

To update the site later: edit the files, then upload / push again. Pages updates automatically.

## How to edit content

All content below is in `js/main.js` (search for the names) unless noted.

| What | Where |
|---|---|
| Add a past event with photos | `EV` list. Format: `["date","name",photoCount,["assets/images/a.jpg","assets/images/b.jpg"]]`. Put the photos in `assets/images/`. |
| Add team members | `TM` list. Format: `["Name","Role","assets/images/photo.jpg"]`. The photo is optional. |
| Replace sample works | `WK` list. Format: `[category,title,excerpt,author,"YYYY-MM-DD",minutes]`. Categories: कविता, ग़ज़ल, कहानी, पुस्तक समीक्षा. |
| Word of the day | `W` list at the top. |
| Upcoming event details | `index.html`: search `आगामी कार्यक्रम` (home card) and `class="pz` (event posters). |
| Registration form link | `index.html`: search `forms.gle`. |
| Colors / fonts | `css/style.css`: variables at the top (`:root`). |

## Things still to fill in (placeholders, nothing invented)

- Event date of the upcoming competition (`शीघ्र घोषित`).
- Names, roles and photos of the faculty coordinator, coordinators and core team.
- Club email and phone number (footer and "View Contact").
- Achievements list on the Events page.
- Real works in "नवीनतम रचनाएँ" (the current cards are marked as samples).
- The second poster slide can be replaced with your real poster image.

## Credits

Logo: original MITS Hindi Samiti logo (unchanged). Instagram: [@hindisamiti.mits](https://www.instagram.com/hindisamiti.mits)
