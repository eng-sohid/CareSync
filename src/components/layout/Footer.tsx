import Link from "next/link";
import { HeartPulse } from "lucide-react";
import { FaFacebook, FaLinkedin, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="mt-16 border-t">
      <div className="mx-auto grid max-w-7xl gap-8 p-6 md:grid-cols-3">
        <div className="space-y-2">
          <p className="flex items-center gap-2 text-xl font-bold text-teal-600">
            <HeartPulse /> CareSync
          </p>
          <p className="text-sm opacity-70">
            CareSync helps you book care. It does not replace professional
            medical advice. In an emergency, go to the nearest hospital.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="/doctors">Find Specialists</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="flex gap-4 text-2xl">
          <a href="https://x.com" aria-label="X">
            <FaXTwitter />
          </a>
          <a href="https://facebook.com" aria-label="Facebook">
            <FaFacebook />
          </a>
          <a href="https://linkedin.com" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
        </div>
      </div>
      <p className="border-t p-4 text-center text-sm">
        © 2026 CareSync. All rights reserved.
      </p>
    </footer>
  );
}
