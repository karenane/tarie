import logo from "@/assets/tarie-logo.png";
import { Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-forest-dark py-16">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <img src={logo} alt="Tarie" className="h-10 brightness-0 invert mb-4" />
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              Modernized governance infrastructure bridging the gap between citizens and government in Nigeria.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-primary-foreground font-bold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              {["About", "For Citizens", "For Officials", "App Features", "FAQ"].map((label) => (
                <a key={label} href={`#${label.toLowerCase().replace(/\s+/g, "-").replace("for-", "")}`} className="text-sm text-primary-foreground/60 hover:text-gold transition-colors">
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-primary-foreground font-bold mb-4">Contact Us</h3>
            <div className="flex flex-col gap-3">
              <a href="mailto:Contactus@tarie.org" className="flex items-center gap-2 text-sm text-primary-foreground/60 hover:text-gold transition-colors">
                <Mail className="w-4 h-4" />
                Contactus@tarie.org
              </a>
              <a href="tel:08147367461" className="flex items-center gap-2 text-sm text-primary-foreground/60 hover:text-gold transition-colors">
                <Phone className="w-4 h-4" />
                08147367461
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center">
          <p className="text-sm text-primary-foreground/40">
            © {new Date().getFullYear()} Tarie. All rights reserved. Building a better Nigeria, one connection at a time.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
