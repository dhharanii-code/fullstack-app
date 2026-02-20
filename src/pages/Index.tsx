import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckSquare, ArrowRight, Zap, Shield, BarChart3 } from "lucide-react";

const features = [
  { icon: Zap, title: "Lightning Fast", desc: "Instantly create and manage tasks with a slick UI" },
  { icon: Shield, title: "Secure Auth", desc: "Protected routes with user authentication" },
  { icon: BarChart3, title: "Track Progress", desc: "Visualize your workflow across statuses" },
];

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full opacity-[0.07]"
          style={{ background: "var(--gradient-primary)", filter: "blur(100px)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-[0.05]"
          style={{ background: "hsl(200 91% 60%)", filter: "blur(80px)" }} />
      </div>

      {/* Navbar */}
      <header className="glass border-b border-border relative z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shadow-glow">
              <CheckSquare className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold gradient-text">TaskFlow</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate("/auth")} className="text-muted-foreground hover:text-foreground">
              Sign In
            </Button>
            <Button onClick={() => navigate("/auth")} className="gradient-primary text-primary-foreground shadow-glow hover:opacity-90 font-semibold">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 relative z-10">
        <div className="animate-fade-in max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-muted-foreground mb-8 border border-primary/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Assignment 1 · Full Stack Web Application
          </div>

          <h1 className="font-display text-5xl sm:text-7xl font-bold text-foreground leading-tight mb-6">
            Manage tasks<br />
            <span className="gradient-text">effortlessly.</span>
          </h1>

          <p className="text-muted-foreground text-lg sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
            A full-stack task manager built with React frontend, localStorage-powered backend simulation, and a clean, modern design system.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => navigate("/auth")}
              className="gradient-primary text-primary-foreground font-semibold shadow-glow hover:opacity-90 h-12 px-8 text-base gap-2"
            >
              Start Managing Tasks
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-20 max-w-4xl mx-auto w-full animate-fade-in">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass rounded-2xl p-6 text-left card-shadow hover:border-primary/30 transition-colors">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow mb-4">
                <Icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-1">{title}</h3>
              <p className="text-muted-foreground text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="relative z-10 border-t border-border py-6 text-center text-muted-foreground text-sm">
        Built with React · localStorage API · Assignment 1
      </footer>
    </div>
  );
};

export default Index;
