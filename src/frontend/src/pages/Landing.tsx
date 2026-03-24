import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle2,
  Crown,
  ShoppingBag,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useRouter } from "../App";

export default function Landing() {
  const { navigate } = useRouter();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <nav
        className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm"
        style={{ borderBottomColor: "oklch(0.75 0.165 75 / 0.25)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Crown className="w-6 h-6 text-gold" />
              <span className="text-xl font-bold tracking-widest gold-text">
                CROWNLY
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#how-it-works"
                className="text-sm text-muted-foreground hover:text-gold transition-colors"
              >
                How It Works
              </a>
              <a
                href="#creators"
                className="text-sm text-muted-foreground hover:text-gold transition-colors"
              >
                For Creators
              </a>
              <a
                href="#brands"
                className="text-sm text-muted-foreground hover:text-gold transition-colors"
              >
                For Brands
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                className="border-gold text-gold hover:bg-gold/10 bg-transparent"
                onClick={() => navigate("/login")}
                data-ocid="nav.login.button"
              >
                Login
              </Button>
              <Button
                size="sm"
                className="gold-gradient text-background font-semibold hover:opacity-90"
                onClick={() => navigate("/signup")}
                data-ocid="nav.signup.button"
              >
                Join Crownly
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden py-24 px-4">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
            style={{
              background:
                "radial-gradient(circle, oklch(0.75 0.165 75 / 0.06) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full"
            style={{
              background:
                "radial-gradient(circle, oklch(0.87 0.16 87 / 0.04) 0%, transparent 70%)",
            }}
          />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8"
            style={{
              borderColor: "oklch(0.75 0.165 75 / 0.3)",
              background: "oklch(0.75 0.165 75 / 0.06)",
            }}
          >
            <Crown className="w-4 h-4 text-gold" />
            <span className="text-sm text-gold font-medium">
              India's Creator Commerce Platform
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            India's creators built
            <br />
            the audience.
            <br />
            <span className="gold-text">Crownly</span> gives them
            <br />
            the business.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Your personal store. Real commissions. Paid same day. No brand
            chasing. Ever.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Button
              size="lg"
              className="gold-gradient text-background font-bold px-8 hover:opacity-90 gold-glow"
              onClick={() => navigate("/signup")}
              data-ocid="hero.signup.primary_button"
            >
              Start as Creator 👑
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-gold text-gold hover:bg-gold/10 bg-transparent px-8"
              onClick={() => navigate("/signup")}
              data-ocid="hero.brand.secondary_button"
            >
              List Your Brand 🏷️
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm text-muted-foreground mb-12">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-gold" /> Zero platform fees
              for 6 months
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-gold" /> Same day payouts
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-gold" /> 100% free to join
            </span>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {[
              "4.5M+ Creators in India",
              "$5.93B Market by 2032",
              "90% Creators Undermonetized",
            ].map((stat) => (
              <div
                key={stat}
                className="px-5 py-2.5 rounded-full text-sm font-medium"
                style={{
                  background: "oklch(0.75 0.165 75 / 0.1)",
                  border: "1px solid oklch(0.75 0.165 75 / 0.25)",
                  color: "oklch(0.87 0.16 87)",
                }}
              >
                {stat}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem */}
      <section
        className="py-20 px-4"
        style={{ borderTop: "1px solid oklch(0.75 0.165 75 / 0.15)" }}
      >
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold tracking-widest text-gold uppercase mb-4 text-center">
            The Problem
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            India has millions of creators.
            <br />
            <span className="text-muted-foreground">
              Almost none of them make real money.
            </span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: TrendingUp,
                title: "Broke Creators",
                text: "88% of Indian creators earn less than 25% of their income from content. They have the audience but not the business.",
              },
              {
                icon: Zap,
                title: "Brand Deal Chaos",
                text: "Brands waste crores on wrong influencers. Creators waste months chasing wrong brands. No smart matching exists.",
              },
              {
                icon: ShoppingBag,
                title: "No Commerce Layer",
                text: "Creators have no clean way to sell products to fans. No storefront. No brand catalogue. No instant payouts.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="p-6 rounded-xl card-glow"
                style={{
                  background: "oklch(0.17 0 0)",
                  border: "1px solid oklch(0.75 0.165 75 / 0.2)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: "oklch(0.75 0.165 75 / 0.1)" }}
                >
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section
        id="how-it-works"
        className="py-20 px-4"
        style={{
          borderTop: "1px solid oklch(0.75 0.165 75 / 0.15)",
          background: "oklch(0.12 0 0)",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-bold tracking-widest text-gold uppercase mb-4 text-center">
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Simple for everyone.
          </h2>
          <div className="space-y-6">
            {[
              {
                n: "01",
                title: "Brand Signs Up",
                text: "Lists products, sets commission rate (15–30%), and uploads their catalogue. One-time setup.",
              },
              {
                n: "02",
                title: "Smart Matching",
                text: "Crownly finds the perfect creators based on niche, audience size, and engagement.",
              },
              {
                n: "03",
                title: "Creator Promotes",
                text: "Creator shares their unique Crownly storefront link. Fans click, browse and buy.",
              },
              {
                n: "04",
                title: "Everyone Gets Paid",
                text: "Creator earns commission same day. Brand gets revenue. Crownly takes platform fee automatically.",
              },
            ].map(({ n, title, text }) => (
              <div
                key={n}
                className="flex gap-6 p-6 rounded-xl"
                style={{
                  background: "oklch(0.17 0 0)",
                  border: "1px solid oklch(0.24 0 0)",
                }}
              >
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm"
                  style={{
                    background: "oklch(0.75 0.165 75 / 0.1)",
                    color: "oklch(0.87 0.16 87)",
                    border: "1px solid oklch(0.75 0.165 75 / 0.3)",
                  }}
                >
                  {n}
                </div>
                <div>
                  <h3 className="font-bold mb-1">{title}</h3>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section
        id="creators"
        className="py-20 px-4"
        style={{ borderTop: "1px solid oklch(0.75 0.165 75 / 0.15)" }}
      >
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold tracking-widest text-gold uppercase mb-4 text-center">
            Three Tiers. One Platform.
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Crownly serves every creator at every stage.
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                tier: "CROWNLY BRANDS",
                sub: "New & Mid Creators",
                followers: "1K — 500K followers",
                popular: false,
                features: [
                  "Browse brand catalogue",
                  "Promote via unique store link",
                  "Earn 15–25% commission per sale",
                  "Get paid same day to bank",
                  "Basic analytics dashboard",
                ],
              },
              {
                tier: "CROWNLY PRO",
                sub: "Established Creators",
                followers: "500K — 5M followers",
                popular: true,
                features: [
                  "Everything in Brands tier",
                  "Crownly negotiates deals for you",
                  "Premium brand access",
                  "Custom storefront design",
                  "Priority creator support",
                  "Advanced analytics",
                ],
              },
              {
                tier: "CROWNLY STUDIO",
                sub: "Celebrities & Stars",
                followers: "5M+ followers",
                popular: false,
                features: [
                  "Full brand built from scratch",
                  "Equity partnership model",
                  "Celebrity store on Crownly",
                  "Dedicated brand team",
                  "Managed deal flow",
                  "Revenue share model",
                ],
              },
            ].map(({ tier, sub, followers, popular, features }) => (
              <div
                key={tier}
                className="relative p-6 rounded-xl"
                style={
                  popular
                    ? {
                        background: "oklch(0.75 0.165 75 / 0.08)",
                        border: "2px solid oklch(0.75 0.165 75 / 0.6)",
                      }
                    : {
                        background: "oklch(0.17 0 0)",
                        border: "1px solid oklch(0.24 0 0)",
                      }
                }
              >
                {popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold text-background gold-gradient">
                    MOST POPULAR
                  </div>
                )}
                <div
                  className="mb-1 text-xs font-bold tracking-widest"
                  style={{
                    color: popular ? "oklch(0.87 0.16 87)" : "oklch(0.65 0 0)",
                  }}
                >
                  {tier}
                </div>
                <h3 className="font-bold text-lg mb-1">{sub}</h3>
                <p className="text-xs text-muted-foreground mb-5">
                  {followers}
                </p>
                <ul className="space-y-2">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold" />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full mt-6"
                  style={
                    popular
                      ? {}
                      : {
                          background: "transparent",
                          border: "1px solid oklch(0.75 0.165 75 / 0.4)",
                          color: "oklch(0.87 0.16 87)",
                        }
                  }
                  onClick={() => navigate("/signup")}
                  data-ocid={`tier.${tier.toLowerCase().replace(/\s/g, "_")}.button`}
                >
                  {popular ? (
                    <span className="gold-gradient w-full h-full absolute inset-0 rounded-md" />
                  ) : null}
                  <span
                    className={
                      popular ? "relative text-background font-bold" : ""
                    }
                  >
                    Get Started
                  </span>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 px-4 text-center"
        style={{
          borderTop: "1px solid oklch(0.75 0.165 75 / 0.15)",
          background: "oklch(0.12 0 0)",
        }}
      >
        <div className="max-w-2xl mx-auto">
          <Crown className="w-12 h-12 text-gold mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Be part of the founding creator community.
          </h2>
          <p className="text-muted-foreground mb-8">
            We are personally onboarding our first 100 creators and 20 brands.
            Zero platform fees for 6 months.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="gold-gradient text-background font-bold px-10 hover:opacity-90 gold-glow"
              onClick={() => navigate("/signup")}
              data-ocid="cta.creator.primary_button"
            >
              Apply as Founding Creator 👑
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-gold text-gold hover:bg-gold/10 bg-transparent px-10"
              onClick={() => navigate("/signup")}
              data-ocid="cta.brand.secondary_button"
            >
              List Your Brand <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-10 px-4"
        style={{ borderTop: "1px solid oklch(0.75 0.165 75 / 0.3)" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-gold" />
              <span className="font-bold tracking-widest gold-text">
                CROWNLY
              </span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a
                href="#how-it-works"
                className="hover:text-gold transition-colors"
              >
                Home
              </a>
              <a href="#creators" className="hover:text-gold transition-colors">
                For Creators
              </a>
              <a href="#brands" className="hover:text-gold transition-colors">
                For Brands
              </a>
              <a
                href="mailto:crownly.official@gmail.com"
                className="hover:text-gold transition-colors"
              >
                Contact
              </a>
            </div>
            <p className="text-xs text-muted-foreground">
              crownly.official@gmail.com
            </p>
          </div>
          <div
            className="mt-8 pt-6 text-center text-xs text-muted-foreground"
            style={{ borderTop: "1px solid oklch(0.24 0 0)" }}
          >
            © {new Date().getFullYear()} Crownly. All rights reserved. India's
            Creator Commerce Platform. Own Your Reign. ·{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
            >
              Built with caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
