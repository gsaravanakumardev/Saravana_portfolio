// "use client";

// import { useState } from "react";
// import { ArrowUpRight, Check } from "lucide-react";
// import { SiBehance, SiGithub, SiDribbble } from "react-icons/si";
// import { FaLinkedin } from "react-icons/fa";

// const SOCIALS = [
//   { href: "https://github.com/gsaravanakumardev", label: "GitHub", Icon: SiGithub },
//   { href: "https://www.linkedin.com/in/saravana-design/", label: "LinkedIn", Icon: FaLinkedin },
//   { href: "https://www.behance.net/saravanan_design", label: "Behance", Icon: SiBehance },
//   { href: "https://dribbble.com/saravananakumar", label: "Dribbble", Icon: SiDribbble },
// ];

// export function Footer() {
//   const [sent, setSent] = useState(false);
//   const [sending, setSending] = useState(false);

//   const handleSayHi = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     const form = e.currentTarget;
//     const formData = new FormData(form);
//     const reachId = formData.get("reachId") as string;
//     const message = formData.get("message") as string;

//     setSending(true);
//     try {
//       const res = await fetch("/api/sayhi", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ reachId, message }),
//       });

//       if (res.ok) {
//         setSent(true);
//         form.reset();
//         setTimeout(() => setSent(false), 3000);
//       }
//     } catch (error) {
//       console.error("Failed to send message:", error);
//     } finally {
//       setSending(false);
//     }
//   };

//   return (
//     <footer className="w-full bg-background/30 backdrop-blur-md border-t border-border/50">
//       <div className="max-w-3xl mx-auto px-6 pt-14 pb-8">
//         {/* Hero line */}
//         <div className="text-center mb-8">
//           <h2
//             className="font-serif text-foreground mb-2"
//             style={{ fontWeight: 400, fontSize: "clamp(1.5rem, 3.2vw, 2rem)", lineHeight: 1.2 }}
//           >
//             Got a project in mind? Let&apos;s make it real.
//           </h2>
//           <p className="text-muted-foreground text-sm font-light max-w-sm mx-auto leading-relaxed">
//             Open to collaborations, freelance work, or just a good conversation about design.
//           </p>
//         </div>

//         {/* Form — underline style, no boxes */}
//         <form onSubmit={handleSayHi} className="max-w-md mx-auto mb-8">
//           <div className="group relative border-b border-border focus-within:border-primary transition-colors">
//             <input
//               type="text"
//               name="reachId"
//               placeholder="Email, phone, LinkedIn, or Instagram"
//               required
//               className="w-full bg-transparent py-3 text-foreground text-sm placeholder:text-muted-foreground/70 focus:outline-none"
//             />
//           </div>
//           <div className="group relative border-b border-border focus-within:border-primary transition-colors mt-1 flex items-end">
//             <input
//               type="text"
//               name="message"
//               placeholder="Say hi..."
//               required
//               className="flex-1 bg-transparent py-3 text-foreground text-sm placeholder:text-muted-foreground/70 focus:outline-none"
//             />
//             <button
//               type="submit"
//               disabled={sending}
//               aria-label="Send message"
//               className="flex items-center gap-1.5 pb-3 pl-3 text-sm font-medium text-foreground hover:text-primary transition-colors disabled:opacity-50"
//             >
//               {sent ? (
//                 <>
//                   Sent <Check size={15} />
//                 </>
//               ) : (
//                 <>
//                   Send <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5" />
//                 </>
//               )}
//             </button>
//           </div>
//         </form>

//         {/* Socials — quiet, icon + hover lift, no card chrome */}
//         <div className="flex items-center justify-center gap-8 mb-8">
//           {SOCIALS.map(({ href, label, Icon }) => (
//             <a
//               key={label}
//               href={href}
//               target="_blank"
//               rel="noreferrer"
//               aria-label={label}
//               className="text-muted-foreground hover:text-primary hover:-translate-y-0.5 transition-all duration-200"
//             >
//               <Icon size={18} />
//             </a>
//           ))}
//         </div>

//         {/* Divider + meta row */}
//         <div className="border-t border-border/50 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
//           <p>© {new Date().getFullYear()} Saravanan. Designed with care.</p>
//           <button
//             onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//             className="hover:text-primary transition-colors"
//           >
//             Back to top
//           </button>
//         </div>
//       </div>
//     </footer>
//   );
// }


const CONTACTS = [
  { label: "Email", value: "gsaravanakumar1101@gmail.com", href: "mailto:gsaravanakumar1101@gmail.com" },
  // { label: "GitHub", value: "github.com/gsaravanakumardev", href: "https://github.com/gsaravanakumardev" },
  { label: "LinkedIn", value: "linkedin.com/in/saravana-design", href: "https://www.linkedin.com/in/saravana-design/" },
  // { label: "Behance", value: "behance.net/saravanan_design", href: "https://www.behance.net/saravanan_design" },
  { label: "Dribbble", value: "dribbble.com/saravananakumar", href: "https://dribbble.com/saravananakumar" },
];

export function Footer() {
  return (
    <footer className="w-full bg-background border-t border-border/50">
      <div className="max-w-2xl mx-auto px-6 py-16">
        {/* dotted divider with pill label */}
        <div className="relative flex items-center justify-center mb-10">
          <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-border" />
          <span className="relative bg-background px-5 py-1.5 rounded-full border border-border text-sm text-foreground">
            Get in touch
          </span>
        </div>

        {/* contact rows */}
        <div className="flex flex-col gap-3 mb-10">
          {CONTACTS.map(({ label, value, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="flex items-center justify-between gap-4 rounded-2xl bg-muted/50 hover:bg-muted transition-colors px-6 py-4"
            >
              <span className="text-muted-foreground text-sm">{label}</span>
              <span className="text-foreground text-sm font-medium truncate">{value}</span>
            </a>
          ))}
        </div>

        {/* bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <p>Designed on coffee and curiosity.</p>
          <nav className="flex items-center gap-3">
            <a href="/" className="hover:text-primary transition-colors">
              Home
            </a>
            <span className="text-border">×</span>
            <a href="/about" className="hover:text-primary transition-colors">
              Journey so far
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}