import Link from "next/link";
import { FaFacebook, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import Logo from "@/components/shared/Logo";
import { departments } from "@/lib/departments";

const explore = [
  { href: "/doctors", label: "Find specialists" },
  { href: "/clinics", label: "Clinics" },
  { href: "/ai-assistant", label: "AI health assistant" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

const social = [
  { href: "https://x.com", label: "CareSync on X", Icon: FaXTwitter },
  {
    href: "https://facebook.com",
    label: "CareSync on Facebook",
    Icon: FaFacebook,
  },
  {
    href: "https://linkedin.com",
    label: "CareSync on LinkedIn",
    Icon: FaLinkedin,
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-[#0c1c2c] text-[#d5e1ea]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-4">
        <div className="space-y-4 md:col-span-1">
          <Logo light />
          <p className="text-sm leading-relaxed">
            CareSync helps you book care. It does not replace professional
            medical advice. In an emergency, call 999 or go to the nearest
            hospital.
          </p>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-white">Explore</h3>
          <ul className="space-y-2">
            {explore.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="hover:text-white hover:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-white">Departments</h3>
          <ul className="space-y-2">
            {departments.map((d) => (
              <li key={d.name}>
                <Link
                  href={`/doctors?department=${encodeURIComponent(d.name)}`}
                  className="flex items-center gap-2 hover:text-white hover:underline"
                >
                  <span className={`h-2 w-2 rounded-full ${d.dot}`} />
                  {d.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-white">Need help?</h3>
          <p className="text-sm">Support hotline: +880 1700-000000</p>
          <p className="mt-1 text-sm">Emergency: call 999</p>
          <div className="mt-4 flex gap-3">
            {social.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-field border border-[#27405a] text-lg hover:border-white hover:text-white"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
      <p className="border-t border-[#1b3249] px-6 py-4 text-center text-sm">
        © 2026 CareSync. All rights reserved.
      </p>
    </footer>
  );
}
