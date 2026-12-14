# BookNook

**Live Site URL:** https://booknook-client-brown-mu.vercel.app

BookNook is a small online library web application where users can browse all books, add new books, borrow books for a few days, and return them easily.

## Key Features

* **Add Books:** Authenticated users can easily upload any book of their choice by filling out a form with full book details, cover image, category, and available copies.
* **Edit and Delete Books:** Authenticated users can view, edit, and delete only the books they have added themselves, ensuring other users' added books cannot be modified or removed.
* **Borrow Books:** Authenticated users can borrow any user-added book if available copies exist, and once all copies are taken, no other user can borrow that same book until an existing borrower returns it; the system also prevents borrowing the same book more than once at the same time.
* **Return Books:** Authenticated users can view only their own borrowed books in the My Borrows section—without seeing books borrowed by other users—and return their borrowed books so available copies update properly.
* **Authentication & Theme Support:** Implements BetterAuth with MongoDB Adapter and Google sign-in to protect private routes across page reloads, while also allowing users to switch between dark and light themes comfortably.

## Tech Stack

* JavaScript
* Next.js (App Router)
* React
* Tailwind CSS & DaisyUI
* Lucide React & React Icons
* Swiper.js
* React Hot Toast
* `next-themes`
* BetterAuth & MongoDB Adapter
* JWT (JSON Web Token)
* Express.js & MongoDB