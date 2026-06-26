"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { PRICING } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Link from "next/link";

export function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Invest in <span className="gradient-text">your wellbeing</span>
          </h2>
          <p className="text-muted text-lg">
            Start free. Upgrade when you&apos;re ready.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {Object.entries(PRICING).map(([key, plan], i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card
                className={`h-full ${key === "premium" ? "shadow-glow border-primary/30" : ""}`}
                glow={key === "premium"}
              >
                <CardContent className="pt-2">
                  {key === "premium" && (
                    <div className="text-xs font-medium text-accent mb-2">
                      MOST POPULAR
                    </div>
                  )}
                  <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">
                      ${plan.price}
                    </span>
                    {plan.price > 0 && (
                      <span className="text-muted">/month</span>
                    )}
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full"
                    variant={key === "premium" ? "default" : "secondary"}
                    asChild
                  >
                    <Link href="/app">
                      {key === "premium" ? "Try Premium Features" : "Continue as Guest"}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "Is SoulSpace a replacement for therapy?",
    a: "No. SoulSpace is an AI emotional companion, not a licensed therapist. We encourage professional help for clinical needs and provide crisis resources when needed.",
  },
  {
    q: "Is my data private?",
    a: "Absolutely. Your journal, conversations, and mood data are encrypted and never sold. You can delete your data at any time.",
  },
  {
    q: "How does the AI remember me?",
    a: "Soul builds a personalized memory of your goals, patterns, and preferences over time — like a friend who truly knows you.",
  },
  {
    q: "What is Future Self Chat?",
    a: "You set a goal (like overcoming anxiety), and AI creates a mentor version of your future self who has already achieved it. It's uniquely motivating.",
  },
  {
    q: "Can I use SoulSpace at night?",
    a: "Yes! Midnight Companion mode activates between 11PM-5AM with warmer colors and gentler responses, because we know nights can be harder.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Frequently asked questions
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Card>
                <CardContent className="pt-2">
                  <h3 className="font-medium mb-2">{faq.q}</h3>
                  <p className="text-sm text-muted leading-relaxed">{faq.a}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-white text-sm font-bold">S</span>
          </div>
          <span className="font-semibold">SoulSpace</span>
        </div>
        <p className="text-sm text-muted text-center">
          SoulSpace is not a therapy service. If you&apos;re in crisis, please
          call 988.
        </p>
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} SoulSpace. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
