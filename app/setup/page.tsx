import Link from "next/link";
import { ArrowLeft, ExternalLink, Key, Zap, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Autopilot Setup | Dyrane Top 40",
  description: "Configure automatic playlist updates for Dyrane Top 40",
};

export default function SetupPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto max-w-4xl px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
            <ArrowLeft className="h-4 w-4" />
            Back to Dyrane Top 40
          </Link>
          
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            <span className="text-primary">Autopilot</span> Setup Guide
          </h1>
          <p className="text-lg text-muted-foreground">
            Configure your Spotify credentials to enable automatic weekly playlist updates.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          <div className="rounded-xl border border-border bg-card p-5">
            <Zap className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold mb-1">Auto Updates</h3>
            <p className="text-sm text-muted-foreground">Fresh tracks every Friday at 9 AM UTC</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <Clock className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold mb-1">Always Fresh</h3>
            <p className="text-sm text-muted-foreground">Trending Afrobeat from top artists</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <Shield className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold mb-1">Secure</h3>
            <p className="text-sm text-muted-foreground">OAuth tokens stored safely</p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-8">
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="bg-primary/5 px-6 py-4 border-b border-border">
              <h2 className="font-serif text-xl font-bold flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">1</span>
                Create a Spotify Developer App
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                <li>Go to the <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-1">Spotify Developer Dashboard <ExternalLink className="h-3 w-3" /></a></li>
                <li>Log in with your Spotify account</li>
                <li>Click <strong className="text-foreground">"Create app"</strong></li>
                <li>Fill in the details:
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                    <li>App name: <code className="bg-secondary px-2 py-0.5 rounded text-sm">Dyrane Top 40 Autopilot</code></li>
                    <li>Redirect URI: <code className="bg-secondary px-2 py-0.5 rounded text-sm">http://localhost:3000/callback</code></li>
                    <li>Select <strong className="text-foreground">Web API</strong></li>
                  </ul>
                </li>
                <li>Click <strong className="text-foreground">"Save"</strong></li>
              </ol>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="bg-primary/5 px-6 py-4 border-b border-border">
              <h2 className="font-serif text-xl font-bold flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">2</span>
                Get Your Client Credentials
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                <li>In your app settings, go to <strong className="text-foreground">"Settings"</strong></li>
                <li>Copy your <strong className="text-foreground">Client ID</strong></li>
                <li>Click <strong className="text-foreground">"View client secret"</strong> and copy it</li>
              </ol>
              <div className="rounded-xl bg-secondary/50 p-4 mt-4">
                <div className="flex items-center gap-2 text-sm font-medium mb-2">
                  <Key className="h-4 w-4 text-primary" />
                  Environment Variables Needed:
                </div>
                <code className="block text-sm text-muted-foreground">
                  SPOTIFY_CLIENT_ID=your_client_id<br />
                  SPOTIFY_CLIENT_SECRET=your_client_secret
                </code>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="bg-primary/5 px-6 py-4 border-b border-border">
              <h2 className="font-serif text-xl font-bold flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">3</span>
                Generate a Refresh Token
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-muted-foreground">
                You need a refresh token with the correct scopes. Use this authorization URL (replace YOUR_CLIENT_ID):
              </p>
              <div className="rounded-xl bg-secondary/50 p-4 overflow-x-auto">
                <code className="text-sm text-muted-foreground break-all">
                  https://accounts.spotify.com/authorize?client_id=YOUR_CLIENT_ID&response_type=code&redirect_uri=http://localhost:3000/callback&scope=playlist-modify-public%20playlist-modify-private%20playlist-read-private
                </code>
              </div>
              <p className="text-muted-foreground text-sm">
                After authorizing, you'll get a code in the URL. Exchange it for tokens using:
              </p>
              <div className="rounded-xl bg-secondary/50 p-4 overflow-x-auto">
                <code className="text-sm text-muted-foreground">
                  curl -X POST https://accounts.spotify.com/api/token \<br />
                  &nbsp;&nbsp;-H "Content-Type: application/x-www-form-urlencoded" \<br />
                  &nbsp;&nbsp;-d "grant_type=authorization_code" \<br />
                  &nbsp;&nbsp;-d "code=YOUR_CODE" \<br />
                  &nbsp;&nbsp;-d "redirect_uri=http://localhost:3000/callback" \<br />
                  &nbsp;&nbsp;-d "client_id=YOUR_CLIENT_ID" \<br />
                  &nbsp;&nbsp;-d "client_secret=YOUR_CLIENT_SECRET"
                </code>
              </div>
              <div className="rounded-xl bg-secondary/50 p-4 mt-4">
                <div className="flex items-center gap-2 text-sm font-medium mb-2">
                  <Key className="h-4 w-4 text-primary" />
                  Environment Variable:
                </div>
                <code className="block text-sm text-muted-foreground">
                  SPOTIFY_REFRESH_TOKEN=your_refresh_token
                </code>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="bg-primary/5 px-6 py-4 border-b border-border">
              <h2 className="font-serif text-xl font-bold flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">4</span>
                Add Security Tokens
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-muted-foreground">
                Generate secure random strings for the cron job and API protection:
              </p>
              <div className="rounded-xl bg-secondary/50 p-4">
                <code className="block text-sm text-muted-foreground">
                  SPOTIFY_PLAYLIST_ID=0pcWjkWSCyyftueBw4wEHs<br />
                  CRON_SECRET=generate_a_random_32_char_string<br />
                  UPDATE_API_KEY=generate_another_random_string
                </code>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="bg-primary/5 px-6 py-4 border-b border-border">
              <h2 className="font-serif text-xl font-bold flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">5</span>
                Deploy to Vercel
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                <li>Add all environment variables in your Vercel project settings</li>
                <li>Deploy your project</li>
                <li>The cron job will automatically run every Friday!</li>
              </ol>
              <Button asChild className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90">
                <a href="https://vercel.com/docs/cron-jobs" target="_blank" rel="noopener noreferrer">
                  Learn More About Vercel Cron Jobs
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-primary/10 via-background to-primary/5 border border-primary/20 p-8">
          <h2 className="font-serif text-2xl font-bold mb-4">All Environment Variables</h2>
          <div className="rounded-xl bg-background/80 p-4 font-mono text-sm space-y-1">
            <p><span className="text-primary">SPOTIFY_CLIENT_ID</span>=your_client_id</p>
            <p><span className="text-primary">SPOTIFY_CLIENT_SECRET</span>=your_client_secret</p>
            <p><span className="text-primary">SPOTIFY_REFRESH_TOKEN</span>=your_refresh_token</p>
            <p><span className="text-primary">SPOTIFY_PLAYLIST_ID</span>=0pcWjkWSCyyftueBw4wEHs</p>
            <p><span className="text-primary">CRON_SECRET</span>=random_32_char_string</p>
            <p><span className="text-primary">UPDATE_API_KEY</span>=random_string_for_manual_updates</p>
          </div>
        </div>
      </div>
    </main>
  );
}
