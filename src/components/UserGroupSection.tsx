import citizenImg from "@/assets/citizen-phone.jpg";
import officialImg from "@/assets/official-work.jpg";
import { Users, Building2, MessageCircle, Eye, Megaphone, Shield, BarChart3, Handshake } from "lucide-react";

const UserGroupSection = () => {
  return (
    <>
      {/* Citizens Section */}
      <section id="citizens" className="py-20 md:py-28 bg-sand">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="order-2 md:order-1 rounded-2xl overflow-hidden shadow-xl">
              <img src={citizenImg} alt="Citizen using Tarie app" loading="lazy" className="w-full object-cover" width={1024} height={1024} />
            </div>
            <div className="order-1 md:order-2">
              <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-1.5 mb-4">
                <Users className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold text-primary">For Citizens</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground leading-tight mb-6">
                Your voice matters.<br />Now it has a direct path.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                For years, citizens have been far from government — their opinions unheard, their communities invisible. Tarie gives you a direct channel to the officials who serve your ward, your LGA, your state.
              </p>
              <div className="grid gap-5">
                {[
                  { icon: Megaphone, title: "Report Issues Directly", desc: "Report civil unrest, infrastructure problems, or community needs straight to your leaders." },
                  { icon: MessageCircle, title: "Propose & Vote", desc: "Submit proposals for your community and vote on immediate development priorities." },
                  { icon: Eye, title: "Know Your Leaders", desc: "Access a directory of all government officials in your state and across Nigeria." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Officials Section */}
      <section id="officials" className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-1.5 mb-4">
                <Building2 className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold text-primary">For Government Officials</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground leading-tight mb-6">
                Govern smarter.<br />Connect directly.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                The system has so many hiccups it hinders your progress, makes your work invisible, or so cumbersome you can barely focus. Tarie streamlines governance so your good plans actually reach the people who voted you in.
              </p>
              <div className="grid gap-5">
                {[
                  { icon: Shield, title: "Direct Communication Channel", desc: "Reach your constituents instantly — no middlemen, no distortion." },
                  { icon: BarChart3, title: "Real-Time Community Insights", desc: "See what your communities actually need, backed by citizen proposals and votes." },
                  { icon: Handshake, title: "Streamlined Governance", desc: "Reduce outsourcing and bureaucracy. Focus on what matters — serving your people." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img src={officialImg} alt="Government official using Tarie platform" loading="lazy" className="w-full object-cover" width={1024} height={1024} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default UserGroupSection;
