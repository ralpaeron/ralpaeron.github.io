// ============================================================
//  MGA PROJECT MO
//  Para magdagdag ng bagong project: kopyahin ang buong { ... } block sa ibaba,
//  idikit sa loob ng [ ] (lagyan ng kuwit sa pagitan), at palitan ang laman.
//  Ilagay ang mga larawan sa folder na "assets". Ang unang project ang
//  lalabas na pinakamalaki sa home page.
// ============================================================
window.PROJECTS = [
  {
    slug: "888-barber-studio",
    title: "888 Barber Studio & Cafe",
    tagline: "Online booking and shop management for a barbershop",
    status: "Demo project · sample data",
    year: "2026",
    role: "Design and development",
    summary:
      "A booking and management web app for a barbershop. Customers book online in a few taps, and the owner runs bookings, customers and daily sales from one dashboard.",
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
  }
];
