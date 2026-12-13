
// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import React, { Suspense } from "react";

// const NavLinksContent = ({ href, children, onClick }) => {
//   const pathName = usePathname();

//   const isActive = href === "/" ? pathName === "/" : pathName.startsWith(href);

//   return (
//     <Link
//       href={href}
//       onClick={onClick}
//       className={`inline-flex items-center gap-1.5 md:gap-1 lg:gap-2 whitespace-nowrap rounded-[5px] px-3 md:px-1.5 lg:px-3 py-1.5 md:py-1 lg:py-1.5 text-sm transition-all duration-200 ${
//         isActive
//           ? "bg-[#F97316]/12 text-[#F97316] font-semibold dark:bg-[#F97316]/15"
//           : "font-normal text-slate-600 hover:bg-[#F97316]/10 hover:text-[#F97316] dark:text-slate-300 dark:hover:bg-[#F97316]/10 dark:hover:text-[#F97316]"
//       }`}
//     >
//       {isActive && (
//         <span className="size-1.5 md:size-1 lg:size-1.5 rounded-full bg-[#F97316]" />
//       )}
//       {children}
//     </Link>
//   );
// };

// const NavLinks = (props) => {
//   return (
//     <Suspense fallback={<span>{props.children}</span>}>
//       <NavLinksContent {...props} />
//     </Suspense>
//   );
// };

// export default NavLinks;

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const NavLinks = ({ href, children, onClick }) => {
  const pathName = usePathname();

  // Check if this link matches the current page
  const isActive = href === "/" ? pathName === "/" : pathName.startsWith(href);

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 md:gap-1 lg:gap-2 whitespace-nowrap rounded-[5px] px-3 md:px-1.5 lg:px-3 py-1.5 md:py-1 lg:py-1.5 text-sm transition-all duration-200 ${
        isActive
          ? "bg-[#F97316]/12 text-[#F97316] font-semibold dark:bg-[#F97316]/15"
          : "font-normal text-slate-600 hover:bg-[#F97316]/10 hover:text-[#F97316] dark:text-slate-300 dark:hover:bg-[#F97316]/10 dark:hover:text-[#F97316]"
      }`}
    >
      {/* Orange dot when active */}
      {isActive && (
        <span className="size-1.5 md:size-1 lg:size-1.5 rounded-full bg-[#F97316]" />
      )}
      {children}
    </Link>
  );
};

export default NavLinks;
