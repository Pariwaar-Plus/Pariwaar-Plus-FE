import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const MobileNavbar = () => {
  return (
    <Sheet>
      <SheetTrigger
        className="lg:hidden p-2 cursor-pointer"
        aria-label="Open navigation menu"
      >
        <Menu />
      </SheetTrigger>
      <SheetContent className="w-[85%] border-l border-white/24 bg-[#0C0A09B2]/70 text-white backdrop-blur-xl sm:max-w-sm">
        <SheetHeader className="border-b border-white/20 px-6 pb-5 pt-8">
          {/* logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image src={"/logo.png"} alt="Logo" width={36} height={36} />
            <span className="text-xl">
              Pariwaar<span className="text-yellow-500">+</span>
            </span>
          </Link>
        </SheetHeader>
        <nav aria-label="Mobile navigation" className="px-6">
          <div className="flex flex-col">
            {[
              { href: "#how-it-work", label: "How It Works" },
              {
                href: "#features",
                label: "What Families Track",
              },
              { href: "#stories", label: "Stories" },
              { href: "#faqs", label: "FAQS" },
              { href: "#support", label: "Support" },
              { href: "#teams", label: "For Teams" },
            ].map((item) => (
              <SheetClose key={item.href} asChild>
                <Link
                  href={item.href}
                  className="border-b border-white/10 py-4 font-medium transition-colors hover:text-yellow-500"
                >
                  {item.label}
                </Link>
              </SheetClose>
            ))}
          </div>
          <div className="flex flex-col gap-3 pt-6">
            <SheetClose asChild>
              <Link
                href="/login"
                className="py-3 text-center font-semibold transition-colors hover:text-yellow-500"
              >
                Login
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <button className="cursor-pointer rounded-full bg-orange-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-700">
                Get Started
              </button>
            </SheetClose>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
};
