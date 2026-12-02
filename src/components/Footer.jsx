import Link from "next/link";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

const headingClass = "text-base font-bold text-slate-900 dark:text-white";
const linkClass =
  "text-sm text-slate-600 transition-colors hover:text-[#F97316] dark:text-slate-400 dark:hover:text-[#F97316]";
const socialBtnClass =
  "flex size-9 items-center justify-center rounded-full bg-[#F97316] text-white transition-colors hover:bg-[#EA580C]";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200  bg-white dark:border-white/10 dark:bg-[#0F172A]">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Brand, Quick, Contact & Follow Us */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="mx-auto flex max-w-sm flex-col items-center text-center sm:mx-0 sm:items-start sm:text-left lg:col-span-4">
            <Link
              href="/"
              className="font-heading flex items-center gap-1.5 font-bold tracking-tight"
            >
              <span className="text-[28px] leading-none text-[#F97316]">
                🕮︎
              </span>
              <span className ="text-[20px] sm:text-[22px]">
                <span className="text-slate-900 dark:text-white">Book</span>
                <span className="text-[#F97316]">Nook</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Discover books, borrow your favorites and enjoy a better reading
              journey with BookNook.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left lg:col-span-2">
            <h3 className={headingClass}>Quick Links</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <Link href="/" className={linkClass}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/books" className={linkClass}>
                  All Books
                </Link>
              </li>
              <li>
                <Link href="/add-book" className={linkClass}>
                  Add Book
                </Link>
              </li>
              <li>
                <Link href="/my-books" className={linkClass}>
                  My Books
                </Link>
              </li>
              <li>
                <Link href="/my-borrows" className={linkClass}>
                  My Borrows
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left lg:col-span-4">
            <h3 className={headingClass}>Contact</h3>
            <ul className="mt-4 flex flex-col items-center gap-3 sm:items-start">
              <li>
                <a
                  href="mailto:contact@booknook.com"
                  className={`flex items-center gap-3 ${linkClass}`}
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#F97316]/10 text-[#F97316]">
                    <FiMail className="size-4" />
                  </span>
                  <span>contact@booknook.com</span>
                </a>
              </li>

              <li>
                <a
                  href="tel:+8801234567890"
                  className={`flex items-center gap-3 ${linkClass}`}
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#F97316]/10 text-[#F97316]">
                    <FiPhone className="size-4" />
                  </span>
                  <span>+880123 456 7890</span>
                </a>
              </li>

              <li className="flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#F97316]/10 text-[#F97316]">
                  <FiMapPin className="size-4" />
                </span>
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Bangladesh
                </span>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left lg:col-span-2">
            <h3 className={headingClass}>Follow Us</h3>
            <ul className="mt-4 flex items-center justify-center gap-3 sm:justify-start">
              {/* Facebook */}
              <li>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className={socialBtnClass}
                >
                  <FaFacebookF className="size-4" />
                </a>
              </li>
              {/* Instagram */}
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className={socialBtnClass}
                >
                  <FaInstagram className="size-4" />
                </a>
              </li>
              {/* Twitter */}
              <li>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className={socialBtnClass}
                >
                  <FaXTwitter className="size-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-10 flex flex-col items-center gap-4 border-t border-slate-200 pt-6 text-center dark:border-white/10 sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © 2026 BookNook. All rights reserved.
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Where every book finds a reader.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;