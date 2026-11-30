// ============================================================
//  MGA PROJECT MO
//  Para magdagdag ng bagong project: kopyahin ang buong { ... } block sa ibaba,
//  idikit sa loob ng [ ] (lagyan ng kuwit sa pagitan), at palitan ang laman.
//  Ilagay ang mga larawan sa folder na "assets".
//
//  highlights      = 3 maikling linya na lalabas sa home page
//  customersTitle  = heading ng "forCustomers" list (default: "For customers")
//  ownerTitle      = heading ng "forOwner" list (default: "For the owner")
//  Kapag walang liveUrl, video, forCustomers, forOwner o note, hindi lang lalabas.
// ============================================================
window.PROJECTS = [
  {
    slug: "888-barber-studio",
    title: "888 Barber Studio & Cafe",
    tagline: "Online booking and shop management for a barbershop",
    status: "Demo project with sample data",
    year: "2026",
    role: "Design and development",
    summary:
      "A booking and management web app for a barbershop. Customers book online in a few taps, and the owner runs bookings, customers and daily sales from one dashboard.",
    highlights: [
      "Customers book in four steps and only see open time slots",
      "One tap turns a finished booking into a sale with a printed receipt",
      "Loyalty stamp card and automatic booking reminders"
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel", "Installable PWA"],
    liveUrl: "https://barbershop-lac-one.vercel.app",
    cover: "assets/admin-dashboard.jpg",
    video: {
      src: "assets/demo.mp4",
      poster: "assets/demo-poster.jpg",
      caption:
        "60-second walkthrough: a customer books on a phone, then the owner taps Done and records the sale."
    },
    forCustomers: [
      "Book in four steps: service, barber, date and time, then name and mobile number.",
      "Only open time slots are shown, so no double bookings.",
      "No account needed. A reference number confirms the booking.",
      "Look up a booking any time with the reference number and phone number.",
      "Optional free account to keep track of bookings."
    ],
    forOwner: [
      "Dashboard with today's bookings, pending and completed, and today's revenue.",
      "Bookings list for today and upcoming, with search by name, phone or reference.",
      "One tap on Done opens Sales with the booking already filled in, then prints a receipt.",
      "Calendar, customers, services, barbers and settings in one admin area.",
      "Works on phones too, and installs like an app."
    ],
    screens: [
      { kind: "admin", src: "assets/admin-bookings.jpg", alt: "Admin bookings list with a Done button on the confirmed booking", caption: "Bookings: the new booking appears right away, with a Done button." },
      { kind: "admin", src: "assets/admin-sales.jpg", alt: "Sales screen with the order already filled in from the booking", caption: "Sales: opens pre-filled from the booking. Just enter the payment." },
      { kind: "admin", src: "assets/admin-receipt.jpg", alt: "Printable receipt after the sale is saved", caption: "Receipt: the booking is marked completed and the sale is recorded." },
      { kind: "admin", src: "assets/admin-dashboard.jpg", alt: "Dashboard with booking counts and today's revenue", caption: "Dashboard: bookings and today's revenue at a glance." },
      { kind: "phone", src: "assets/phone-datetime.jpg", alt: "Phone screen to choose a date and time", caption: "Customer: choose a date and time." },
      { kind: "phone", src: "assets/phone-confirmed.jpg", alt: "Phone screen with the booking confirmed and a reference number", caption: "Customer: booking confirmed instantly." }
    ],
    note:
      "Built with care: row-level security on the database, with secret keys kept on the server and never in the browser. Admin actions sit behind a login."
  },
  {
    slug: "gym-management-system",
    title: "Gym Management System",
    tagline: "Memberships, QR check-in and payments for a gym",
    status: "Demo project with sample data",
    year: "2026",
    role: "Design and development",
    summary:
      "A web app for running a gym's front desk. Staff check members in by scanning a QR code, and the owner tracks memberships, payments and revenue from one dashboard.",
    highlights: [
      "Members check in with a live QR code that changes every few seconds",
      "Payments by cash, GCash or Maya, with receipts and CSV export",
      "Separate access for admins, staff and trainers"
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Supabase", "QR code scanning", "Installable PWA"],
    cover: "assets/gym-dashboard.jpg",
    customersTitle: "For members",
    forCustomers: [
      "A live QR code on the member's phone that refreshes every few seconds, so a screenshot can't be reused.",
      "Members without a phone can use a printed QR card.",
      "Membership status, visits and payments in one place."
    ],
    ownerTitle: "For the gym owner and staff",
    forOwner: [
      "Dashboard with monthly revenue, active members, check-ins and busiest hours.",
      "Members list with filters for active, expiring soon and expired.",
      "Payments by cash, GCash or Maya, with receipt numbers and export to Excel (CSV).",
      "Cash collected per staff member, to match the drawer at the end of each shift.",
      "Membership plans, trainer assignment, and an activity log that can't be edited or deleted."
    ],
    screens: [
      { kind: "admin", src: "assets/gym-dashboard.jpg", alt: "Gym dashboard with revenue, active members, check-ins and charts", caption: "Dashboard: revenue, members, check-ins and busiest hours." },
      { kind: "admin", src: "assets/gym-members.jpg", alt: "Members list with plan and days left for each member", caption: "Members: every plan with days left, and filters for expiring and expired." },
      { kind: "admin", src: "assets/gym-payments.jpg", alt: "Payments page with totals per payment method and a list of receipts", caption: "Payments: totals per method, cash per staff, and receipts." },
      { kind: "phone", src: "assets/gym-phone-qr.jpg", alt: "Member's live QR code for check-in", caption: "Member: a live QR code to show at the front desk." }
    ],
    note:
      "Built with care: each role only sees what it needs, and every change to members, payments, plans and settings is recorded with who made it."
  }
];
