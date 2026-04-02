import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const WaitlistSection = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setError("");

    try {
      // Insert into Supabase
      const { error: dbError } = await supabase
        .from("waitlist_submissions")
        .insert({ email: email.trim() });

      if (dbError) {
        if (dbError.code === "23505") {
          setError("This email is already on the waitlist!");
          setLoading(false);
          return;
        }
        throw dbError;
      }

      // Send notification email via edge function
      await supabase.functions.invoke("send-waitlist-email", {
        body: { email: email.trim() },
      });

      setSubmitted(true);
      setEmail("");
    } catch (err: any) {
      console.error("Waitlist error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="waitlist" className="py-20 md:py-28 bg-primary">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-3">Coming Soon</p>
          <h2 className="text-3xl md:text-5xl font-black text-primary-foreground leading-tight mb-4">
            Join the Tarie Waitlist
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 leading-relaxed">
            Be among the first to experience a new era of civic engagement. The Tarie mobile app is free — sign up to get early access and help shape the future of governance in Nigeria.
          </p>

          {submitted ? (
            <div className="bg-primary-foreground/10 rounded-xl p-6 border border-primary-foreground/20">
              <p className="text-primary-foreground text-lg font-bold">🎉 You're on the list!</p>
              <p className="text-primary-foreground/70 mt-1">We'll notify you when the app is ready. Thank you for believing in a better Nigeria.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-lg px-5 py-3.5 bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold text-base"
              />
              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-gold px-8 py-3.5 text-base font-bold text-accent-foreground hover:opacity-90 transition-opacity shrink-0 disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Join Waitlist"}
              </button>
            </form>
          )}
          {error && (
            <p className="text-red-300 mt-3 text-sm">{error}</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default WaitlistSection;
