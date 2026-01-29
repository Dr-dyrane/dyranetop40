"use client";

import React from "react"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Check, Loader2 } from "lucide-react";

export function EmailSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    
    // Simulate API call - replace with actual email service
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setStatus("success");
    setEmail("");
    
    // Reset after 3 seconds
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Mail className="w-8 h-8 text-primary" />
          </div>
          
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Get <span className="text-primary">Exclusive</span> Updates
          </h2>
          
          <p className="text-muted-foreground mb-8 text-lg">
            Be the first to know when we drop new tracks. Weekly playlist updates delivered to your inbox.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={status === "loading" || status === "success"}
              className="flex-1 h-12 bg-card border-border/50 focus:border-primary"
            />
            <Button
              type="submit"
              size="lg"
              disabled={status === "loading" || status === "success"}
              className="h-12 px-8"
            >
              {status === "loading" && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {status === "success" && <Check className="w-4 h-4 mr-2" />}
              {status === "success" ? "Subscribed!" : "Subscribe"}
            </Button>
          </form>

          <p className="text-xs text-muted-foreground mt-4">
            No spam, unsubscribe anytime. Join 1,000+ Afrobeat lovers.
          </p>
        </div>
      </div>
    </section>
  );
}
