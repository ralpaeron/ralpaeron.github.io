# Ralp Aeron Alipio — Portfolio

Personal portfolio of **Ralp Aeron Alipio**, a web system developer from the Philippines who builds booking and management systems for small businesses.

**Live site:** https://ralpaeron.github.io

## Projects

**888 Barber Studio & Cafe** — online booking and shop management for a barbershop (demo project with sample data). Live demo: https://barbershop-lac-one.vercel.app

- Customers book in four steps and only see open time slots, so there are no double bookings
- The owner manages bookings, customers, services, barbers and daily sales from one dashboard
- Built with Next.js, TypeScript, Tailwind CSS and Supabase, deployed on Vercel as an installable PWA

**Gym Management System** — memberships, QR check-in and payments for a gym (demo project with sample data). Live demo: https://ralpaeron-gym-management-system.vercel.app

- Members check in with a live QR code that changes every 30 seconds
- Payments by cash, GCash or Maya, with receipts and CSV export
- Built with React, Vite, Tailwind CSS and Supabase, with separate access for admins, staff and trainers

## Tech stack

This site is plain HTML, CSS and JavaScript, with no build step and no dependencies. Open `index.html` in a browser to view it locally.

## Project structure

| File / folder | Purpose |
|---|---|
| `index.html` | Home page: hero, projects, services, process, about, contact |
| `project.html` | Project detail page, filled in automatically from `js/projects.js` |
| `js/site.js` | Site name and contact links |
| `js/projects.js` | List of projects shown on the site |
| `js/app.js` | Renders the projects and project pages |
| `css/style.css` | Styles |
| `assets/` | Images and videos |

## Adding a project

1. Put the screenshots (and video, if any) in `assets/`.
2. Open `js/projects.js`, copy an existing `{ ... }` project block, paste it below with a comma in between, and update its fields (`slug`, `title`, `summary`, `stack`, `cover`, `screens`, etc.).
3. Commit and push. GitHub Pages updates the site within a few minutes.

The first project in the list is featured on the home page. Optional sections (`video`, `forCustomers`, `forOwner`, `note`) are hidden when left out.

## Notes

- Screenshots use demo data only. No real customer names, numbers or receipts.
- No API keys, `.env` files or passwords are stored in this repository.

© 2026 Ralp Aeron Alipio
