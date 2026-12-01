# Portfolio redesign brief: codesome3d.github.io/3d-viz-prtf

Handoff document for a new working thread. It contains the context, the positioning, ready-to-use copy and a prioritized task list for reworking the portfolio site.

---

## 1. Context

**Owner:** Egor Baklykov, 3D Generalist based in Poznań, Poland.
**Site:** https://codesome3d.github.io/3d-viz-prtf/ (static site on GitHub Pages). It is the main page shown to potential clients and employers; there is no other personal website yet.
**Related links:** LinkedIn https://www.linkedin.com/in/egorbaklykov/ · AI portfolio https://codesome3d.github.io/portfolio_ai/ · Email jegor.baklykov@gmail.com

**Current situation:** looking for a job (in-house or studio) and for freelance clients. The previous employer (Light Origin, 2021–2026) lost most of its clients and cut 70% of staff.

**Long-term goal:** an own studio-workshop serving technology companies (electronics, machinery, robotics): 3D visualization + physical prototypes (3D printing) + training for client teams.

### Verified facts (use only these; do not invent numbers or clients)

- 15+ years in 3D; 250+ freelance projects for 50+ clients; 11 repeat clients.
- Clients and work include ABB (200+ marketing and website animations: industrial robots, electrification), Conmed (medical devices), AMD (3D asset optimization and technical animation for a Radeon ProRender real-time demo, via Luxoft), Rockwool, Mighty Buildings (visualizations of 3D-printed prefab houses), a QuantumSoft oil and gas software project (~200 technical models), 33 Penguins (300+ branded retail outlets).
- NDA work: major Middle East real estate developers, one of the world's largest automotive suppliers, a London-based global design and innovation agency. **Never name NDA clients.**
- Built AI-assisted Python scripts for scene optimization and texture baking, saving tens of hours per project.
- Education: TUSUR (Tomsk State University of Control Systems and Radioelectronics), Radio Equipment Design and Manufacturing, 2000–2005. This engineering background is a key differentiator.
- Languages: English C2, Polish C2, Russian native.
- Tools: 3ds Max, Blender, Cinema 4D, Autodesk Fusion (CAD), Unreal Engine; Corona, V-Ray, Redshift, Cycles; tyFlow, Phoenix FD; After Effects, Premiere Pro, Photoshop, Illustrator, Figma; Python; photogrammetry, 3D Gaussian Splatting; ComfyUI, Kling, Veo and other AI tools.
- Freelance brand in the CV: "Do Some 3D Studio" (domain prefix "codesome3d"). Decide whether to surface it on the site.

### Personal strengths that the site should reflect

From a CliftonStrengths-style assessment: **Learner, Achiever, Analytical, Restorative, Belief**, supported by Developer, Focus, Self-Assurance, Relator, Maximizer. Translated into site messaging:

| Strength | What the site should show |
|---|---|
| Analytical + engineering education | "I understand how your product works": CAD/wireframe breakdowns, accurate exploded views and internals |
| Achiever | Full pipeline end to end, from brief and CAD to final film |
| Restorative | Turning messy CAD and raw materials into clean, working assets; pipeline automation |
| Developer | Breakdowns that explain the process; training and workshops as a service |
| Belief | Focus on products that are genuinely useful: industry, engineering, medical |

Influencing talents are low, so the site has to do the selling: clear value, proof (clients, cases, testimonials) and an easy next step for the visitor.

---

## 2. Diagnosis of the current site

**Working well (keep):** dark theme that suits renders; search and filters; deep links to projects (`#project=...`); clean mobile layout; meta description and OG image in place.

**Problems:**

1. **No animation.** The core specialization is product and technical animation, but the site shows only stills. There is no showreel.
2. **The hero speaks to artists, not clients.** "Product, concept and architectural renders. Every work lists the software and render engine behind it." Clients care about their problem, not the renderer.
3. **Uncurated mix.** Industrial work (Mayekawa, SKAKO) sits next to concept art (Crypto Coins, Space Teapot, Veritamorph) and 2015 projects (Apple Recover Center, Koh-Saah Ring).
4. **Filters by software** (3ds Max / Blender / Cycles...) instead of by industry or task.
5. **Thin project descriptions,** e.g. Mayekawa: "Mayekawa Compressor product visualization in studio environment." No task, process or result.
6. **Missing sections:** About, client list, services, testimonials, a contact call to action at the bottom.
7. **Inconsistent title:** header "3D Content Creation & Visualization", hero "3D Generalist", footer "3D Visualization Artist", page title "3D Product Visualization & CGI Artist".
8. **"Owner Access"** link visible in the public footer.
9. **"AI Portfolio"** is the first nav item, which pulls industrial clients away from the main offer.
10. **github.io address** reads as temporary.

---

## 3. Ready-to-use copy

### Unified title (use everywhere: header, hero eyebrow, footer, page title, LinkedIn)

> **Technical 3D Animation & Product Visualization**

Short form for tight spaces: **Technical 3D Artist**.

### Page `<title>` and meta description

```text
Egor Baklykov | Technical 3D Animation & Product Visualization for Industry
```

```text
Technical 3D animation and product visualization for industrial, robotics and tech companies. From CAD to final film. 15+ years, 250+ projects, clients including ABB and AMD. Based in Poznań, Poland.
```

### Header

- Name: **Egor Baklykov**
- Subtitle: **Technical 3D Animation & Product Visualization**
- Nav (in this order): **Work · About · Contact · LinkedIn · AI Production**

### Hero

Eyebrow:
```text
EGOR BAKLYKOV / TECHNICAL 3D ARTIST / POZNAŃ, PL
```

Headline:
```text
Show how your product works.
```

Subheadline:
```text
Technical 3D animation and product visualization for industrial, robotics and tech companies. From your CAD files to a film your customers understand in seconds.
```

Proof line:
```text
15+ years · 250+ projects · ABB, AMD, Rockwool
```

Primary button: **Watch showreel**
Secondary button: **Send your CAD file**  (mailto link, or scroll to the contact section)

### Client strip (under the hero)

```text
Trusted by ABB · AMD · Rockwool · Conmed · Mighty Buildings
```

Use text only unless logo use is confirmed to be allowed.

### Services (3 or 4 cards)

1. **Product & technical animation.** Assembly, disassembly, mechanisms in motion, camera flythroughs. From CAD to final edit.
2. **Exploded views & internals.** Show what is inside a machine or device, part by part, with engineering accuracy.
3. **Product stills for web, print and trade shows.** Studio and in-context renders that match your brand.
4. **Training & workshops.** Blender and 3D visualization workshops for marketing and engineering teams, in English, Polish or Russian.

### About

```text
I'm Egor, a 3D artist with an engineering degree in radio equipment design. I read CAD files and technical drawings the way engineers do, so I can show complex machinery accurately, not just attractively.

For 15+ years I have created product and technical animations for clients such as ABB (200+ animations of industrial robots and electrification systems), AMD and Rockwool. I handle the full pipeline myself, from storyboard and CAD cleanup to animation, VFX and final edit, and I write Python tools that automate the repetitive parts.

Based in Poznań, Poland. Working in English, Polish and Russian. Open to full-time roles and freelance projects.
```

### Contact section (bottom of the page)

Heading:
```text
Have a product to show?
```

Body:
```text
Send me your CAD files, drawings or even photos, and a few words about where the visuals will be used. I'll reply within one business day with questions and a rough estimate.
```

Button: **jegor.baklykov@gmail.com** (show the address as text as well as the mailto link)
Secondary: **LinkedIn**

> Before publishing "within one business day", confirm it is a promise Egor wants to keep. Adjust if not.

### Footer

```text
Egor Baklykov · Technical 3D Animation & Product Visualization · Poznań, Poland
© 2026 Egor Baklykov
```

Remove the "Owner Access" link from the public footer (keep it reachable only via a direct URL if it is still needed).

---

## 4. Project case template

Each project page gets 3–4 short lines plus one "before / after" image.

```text
Client:   <company or "Confidential (NDA)">
Task:     <what the client needed and where the visuals are used: website, trade show, investor deck>
Input:    <what Egor received: STEP/CAD with N parts, drawings, photos only>
Work:     <CAD cleanup, topology, materials, animation, scripting, VFX>
Result:   <where it is used / what it gave the client>
Tools:    <short list>
```

Visual rule: add at least one **CAD / clay / wireframe vs. final render** comparison per case. This is the strongest proof of engineering understanding.

### Example: Mayekawa Compressor (draft, Egor must fill the bracketed facts)

```text
Client:   Mayekawa
Task:     Product visualization of an industrial compressor unit for [website / brochure / trade show].
Input:    [CAD model / number of parts / format].
Work:     CAD cleanup and preparation, studio lighting and materials, detail close-ups of the internal components.
Result:   [where the images are used].
Tools:    Blender, Cycles
```

**Do not publish bracketed placeholders.** Ask Egor for the real details first.

---

## 5. Curation

### Lead with industrial and product work (in this order, adjust after review)

1. Mayekawa Compressor (2025)
2. SKAKO Alpha Mixer (2024)
3. Warehouse Industrial Logistics (2026)
4. Holographic Sight Explosion Scheme (2025)
5. Clicker Microdevice Internals (2025)
6. Industrial Mechanism (2020)
7. King Air (2025)
8. Dansk Gummy Industry (2024)
9. Modern 3D Printed House, Mighty Buildings (2020)
10. Ring Crown, Studio Showcase (2025)

### Move to a separate "Personal / Concept" section, or remove

Crypto Coins, Space Teapot, Cinematic Views Exploration, Veritamorph Jukebox, R&D Visuals.

### Review for removal (older, check if they still meet the current quality bar)

Apple Recover Center (2015), Koh-Saah Ring (2015).

Target: **10–12 strong works** on the main grid.

### New filter taxonomy

Primary (by industry/task): **Industrial machinery · Consumer products · Exploded views & internals · Architecture · Personal**
Secondary (keep, collapsed): software and renderer.

---

## 6. Prioritized task list

**P1. Highest impact**
1. Add a showreel (60–90 s) to the hero or right below it. Egor needs to provide the video file or a Vimeo/YouTube link.
2. Replace hero copy and the unified title (section 3).
3. Re-order and curate works (section 5); introduce industry/task filters.
4. Add short looping videos to project cards where animation exists.

**P2. Trust and conversion**
5. Add the client strip, Services, About and Contact sections (section 3).
6. Rewrite project descriptions with the case template (section 4), starting with the top 5 projects.
7. Add CAD/wireframe vs. final comparisons.
8. Remove "Owner Access" from the footer; move "AI Portfolio" to the end of the nav and rename it "AI Production".
9. Update the page title and meta description.

**P3. Later**
10. Testimonials (2–3 quotes after LinkedIn recommendations are collected).
11. Custom domain on GitHub Pages; decide whether to use the "Do Some 3D Studio" brand.
12. Polish version (at least hero, About and Contact).

---

## 7. Constraints for the next thread

- Use only facts from section 1. Ask Egor before adding numbers, clients, results or quotes.
- Never name NDA clients or show NDA work.
- Keep the existing dark visual style, search, deep links and mobile layout; they work well.
- Ask Egor for assets the site needs: showreel, animation clips, CAD/wireframe screenshots, case details.
- The site is a static GitHub Pages site; the repository is not in this folder. The next thread needs the local path or the repository URL.
