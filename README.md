# Boat Inquiry & Quote Manager (concept demo)

A web app concept for a boat-party event company, built around one question: what happens after a guest asks for a quote? Guests find a boat and request a quote, and staff track every inquiry through to confirmation.

**Live demo:** <https://boat-inquiry-demo.netlify.app/>

![Find a boat view](documents/finder.png)
![Request a Quote](documents/quote-drawer.png)
![Inquiries pipeline view](documents/inquiries.png)

> This is a concept project with fictional boats, prices and customers. It is not affiliated with or a replacement for any company's real website.

## Features

**Guest view (Find a boat)**q

- Filter 10 sample boats by guests, location, event type and maximum budget
- Results update live and are sorted by price
- Request a quote with optional add-ons (DJ, catering per guest, limo, photographer, sound and lighting)
- Live price estimate that updates as add-ons are selected
- Form validation for name, contact and event date

**Staff view (Inquiries)**

- Four-stage pipeline board: New, Quoted, Confirmed, Done
- Move inquiries forward or back, or remove them
- Summary stats: total inquiries, waiting for a reply, and confirmed value
- Quote requests from the guest view appear in the New column

## Tech stack

React 18, TypeScript, Vite, plain CSS (light and dark mode), deployed on Netlify.

## Project structure

    src/
      App.tsx            layout, hash routing (#finder, #admin), toast messages
      Finder.tsx         filters, boat cards, quote panel
      Admin.tsx          pipeline board
      data.ts            types, sample boats, add-ons, helpers
      useInquiries.ts    custom hook that saves inquiries to localStorage

## How it works

- Typed models (`Boat`, `Addon`, `Inquiry`, `Status`) are defined in `data.ts`.
- Inquiry state lives in `App.tsx` and is shared by both views, so a quote request appears on the board straight away.
- A custom hook saves inquiries in the browser's localStorage, with a fallback if storage is unavailable.
- Quote total = boat day price + add-ons. Catering is charged per guest and other add-ons are flat fees.

## Run locally

    npm install
    npm run dev

## Build

    npm run build

Deploys to Netlify as is (build command `npm run build`, publish directory `dist`).

## Limitations

- Data is stored only in the visitor's own browser, so staff can't see inquiries that other visitors submit.
- No login, availability calendar, or real notifications.

## Roadmap

- ASP.NET Core Web API with SQL Server so inquiries are saved on a server
- JWT login for the staff view
- Email or LINE notifications for new inquiries
- Availability check by date
- PDF quote export

## Author

Phone Myat Paing, web developer in Bangkok.
[GitHub](https://github.com/PhPaing) | [LinkedIn](https://www.linkedin.com/in/phone-myat-paing-572707386/) | <phonemyatp27@gmail.com>
