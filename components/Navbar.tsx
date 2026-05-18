"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/store/cart-store";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/admin", label: "Admin" },
];

// export default function Navbar() {
//   const pathname = usePathname();
//   const items = useCartStore((s) => s.items);

//   const [mounted, setMounted] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   const itemCount = items.reduce(
//     (acc: number, item: any) => acc + item.quantity,
//     0
//   );

//   return (
//     <>
//       <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-xl">
//         <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
//           {/* LOGO */}
//           <Link
//             href="/"
//             className="group relative text-2xl font-black tracking-[0.2em] text-white"
//           >
//             Lena Turzyn
//             <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-white transition-all duration-500 group-hover:w-full" />
//           </Link>

//           {/* DESKTOP NAV */}
//           <div className="hidden items-center gap-10 md:flex">
//             {navLinks.map((link) => {
//               const active = pathname === link.href;

//               return (
//                 <Link
//                   key={link.href}
//                   href={link.href}
//                   className={`relative text-sm font-medium uppercase tracking-widest transition-all duration-300 ${
//                     active
//                       ? "text-white"
//                       : "text-white/60 hover:text-white"
//                   }`}
//                 >
//                   {link.label}

//                   {active && (
//                     <motion.div
//                       layoutId="navbar-indicator"
//                       className="absolute -bottom-2 left-0 h-[2px] w-full bg-white"
//                     />
//                   )}
//                 </Link>
//               );
//             })}
//           </div>

//           {/* RIGHT SIDE */}
//           <div className="flex items-center gap-4">
//             {/* CART */}
//             <Link
//               href="/cart"
//               className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-300 hover:border-white/20 hover:bg-white/10"
//             >
//               <ShoppingBag className="h-5 w-5 text-white transition-transform duration-300 group-hover:scale-110" />

//               {mounted && itemCount > 0 && (
//                 <motion.span
//                   initial={{ scale: 0 }}
//                   animate={{ scale: 1 }}
//                   className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-black"
//                 >
//                   {itemCount}
//                 </motion.span>
//               )}
//             </Link>

//             {/* MOBILE MENU BUTTON */}
//             <button
//               onClick={() => setMobileOpen(!mobileOpen)}
//               className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-300 hover:bg-white/10 md:hidden"
//             >
//               {mobileOpen ? <X size={22} /> : <Menu size={22} />}
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* MOBILE MENU */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.25 }}
//             className="fixed left-0 top-20 z-40 w-full border-b border-white/10 bg-black/95 backdrop-blur-2xl md:hidden"
//           >
//             <div className="flex flex-col px-6 py-6">
//               {navLinks.map((link, i) => {
//                 const active = pathname === link.href;

//                 return (
//                   <motion.div
//                     key={link.href}
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: i * 0.05 }}
//                   >
//                     <Link
//                       href={link.href}
//                       onClick={() => setMobileOpen(false)}
//                       className={`flex items-center justify-between border-b border-white/5 py-4 text-lg font-semibold transition-all duration-300 ${
//                         active
//                           ? "text-white"
//                           : "text-white/60 hover:text-white"
//                       }`}
//                     >
//                       {link.label}
//                     </Link>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* SPACER */}
//       <div className="h-20" />
//     </>
//   );
// }


export default function Navbar() {
  return (
    <nav className="p-4 border-b">
      Navbar
    </nav>
  );
}