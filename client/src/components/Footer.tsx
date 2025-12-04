import { Linkedin, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-bold mb-4">Neima Ahmed</h3>
            <p className="text-secondary-foreground/80 text-sm leading-relaxed">
              AI Governance & Compliance Specialist bridging human rights,
              digital ethics, and responsible innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <a
                href="#about"
                className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors text-sm"
              >
                About
              </a>
              <a
                href="#projects"
                className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors text-sm"
              >
                Projects
              </a>
              <a
                href="#experience"
                className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors text-sm"
              >
                Experience
              </a>
              <a
                href="#skills"
                className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors text-sm"
              >
                Skills
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Get in Touch</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-secondary-foreground/80 text-sm">
                <MapPin size={16} />
                <span>Amsterdam, Netherlands</span>
              </div>
              <a
                href="mailto:neima@example.com"
                className="flex items-center gap-2 text-secondary-foreground/80 hover:text-secondary-foreground transition-colors text-sm"
              >
                <Mail size={16} />
                <span>neima@example.com</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-secondary-foreground/80 hover:text-secondary-foreground transition-colors text-sm"
              >
                <Linkedin size={16} />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-secondary-foreground/20 text-center text-sm text-secondary-foreground/60">
          <p>© {new Date().getFullYear()} Neima Ahmed. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
