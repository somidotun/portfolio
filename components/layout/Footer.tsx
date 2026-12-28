import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const SOCIALS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ayo-oluwole-oluwasomidotun-51a94522a/",
    icon: FaLinkedin,
  },
  {
    name: "GitHub",
    href: "https://github.com/somidotun",
    icon: FaGithub,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/somidotun07/",
    icon: FaInstagram,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/qr/PAH5XQKI5CDSN1",
    icon: FaWhatsapp,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#f8f9fa] border-t border-slate-100 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center">
        <div className="flex items-center gap-4">
          {SOCIALS.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                title={social.name}
                aria-label={social.name}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-600 shadow-xs hover:border-[#61c728] hover:text-[#2f8f1c] transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>

        <p className="text-xs text-slate-400">
          Copyright &copy; {year} Somidotun.dev. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
