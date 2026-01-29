"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Zap, Clock, RefreshCw, CheckCircle2, AlertCircle } from "lucide-react";

interface AutopilotStatusProps {
  lastUpdated?: string;
  isConfigured?: boolean;
}

export function AutopilotStatus({ lastUpdated, isConfigured = false }: AutopilotStatusProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-background to-primary/10 p-6 md:p-8">
      {/* Decorative elements */}
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-primary/5 blur-2xl" />
      
      <div className="relative">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <Zap className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-foreground">Autopilot Mode</h3>
            <p className="text-sm text-muted-foreground">Auto-updates every Friday at 9 AM UTC</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            {isConfigured ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span className="text-green-500">Autopilot Active</span>
              </>
            ) : (
              <>
                <AlertCircle className="h-4 w-4 text-amber-500" />
                <span className="text-amber-500">Pending Configuration</span>
              </>
            )}
          </div>
          
          {lastUpdated && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Last updated: {new Date(lastUpdated).toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
          )}
        </div>

        <div className="mt-6 rounded-xl bg-card/50 border border-border/50 p-4">
          <p className="text-sm text-muted-foreground leading-relaxed">
            Dyrane Top 40 automatically refreshes with the hottest Afrobeat tracks every week. 
            Our algorithm searches for trending songs from top African artists and curates the best 40 tracks for you.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ManualUpdateButton() {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleUpdate = async () => {
    setIsLoading(true);
    setStatus("idle");

    try {
      const response = await fetch("/api/playlist/update", {
        method: "POST",
        headers: {
          "x-api-key": "demo-key", // In production, use a real API key
        },
      });

      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      onClick={handleUpdate}
      disabled={isLoading}
      variant="outline"
      className="border-primary/30 hover:bg-primary/10 hover:border-primary/50 bg-transparent"
    >
      {isLoading ? (
        <>
          <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
          Updating...
        </>
      ) : status === "success" ? (
        <>
          <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
          Updated!
        </>
      ) : status === "error" ? (
        <>
          <AlertCircle className="mr-2 h-4 w-4 text-red-500" />
          Failed
        </>
      ) : (
        <>
          <RefreshCw className="mr-2 h-4 w-4" />
          Manual Update
        </>
      )}
    </Button>
  );
}
