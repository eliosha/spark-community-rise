import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import logoAsset from "@/assets/tiif-logo.png.asset.json";

export function Footer() {
  return (
    <footer className="mt-auto bg-primary-deep text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <img
            src={logoAsset.url}
            alt="The Inspired to Inspire Foundation (TIIF) logo"
            width={1254}
            height={1254}
            className="size-20 rounded-xl object-contain"
          />
          <p className="mt-4 font-display text-lg font-bold">The Inspired to Inspire Foundation</p>
          <p className="mt-3 max-w-sm text-sm opacity-80">
            Inspiring people. Empowering communities. Creating sustainable futures in rural Western
            Uganda.
          </p>
        </div>

        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-wide opacity-70">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { to: "/about", label: "About Us" },
              { to: "/team", label: "Our Team" },
              { to: "/approach", label: "Our Approach" },
              { to: "/programs", label: "Our Programs" },
              { to: "/impact", label: "Our Impact" },
              { to: "/get-involved", label: "Get Involved" },
              { to: "/donate", label: "Donate" },
              { to: "/news", label: "News & Updates" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="opacity-80 transition-opacity hover:opacity-100">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-wide opacity-70">
            Contact
          </p>
          <ul className="mt-4 space-y-3 text-sm opacity-85">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              Kihihi Subcounty, Kanungu District, Western Uganda
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 size-4 shrink-0" />
              theinspiredtoinspireproject7@gmail.com
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 size-4 shrink-0" />
              0786762668
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs opacity-70">
          &copy; {new Date().getFullYear()} The Inspired to Inspire Foundation (TIIF). A
          community-based organization founded on 2 March 2021.
        </p>
      </div>
    </footer>
  );
}
