import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { GraduationCap, Loader2, Mail, Lock, AlertCircle } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address");
      return;
    }

    if (!password) {
      setError("Please enter your password");
      return;
    }

    const result = await login(email, password);

    if (result.success) {
      // Redirect to dashboard after successful login
      navigate("/");
    } else {
      setError(result.error || "Login failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo and Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <GraduationCap className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold font-serif tracking-tight text-primary uppercase">
            KABALE PREPARATORY SCHOOL
          </h1>
          <p className="text-muted-foreground">Timetable Management System</p>
        </div>

        {/* Login Card */}
        <Card className="border-0 shadow-xl bg-card/80 backdrop-blur-sm">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-2xl font-serif text-center">Welcome Back</CardTitle>
            <CardDescription className="text-center">
              Sign in to access your dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive" className="animate-fade-in">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@kps.ac.ug"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    disabled={isLoading}
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Button variant="link" className="px-0 h-auto text-xs text-muted-foreground">
                    Forgot password?
                  </Button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    disabled={isLoading}
                    autoComplete="current-password"
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full h-11 text-base font-medium"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            {/* Demo Credentials - Click to fill */}
            <div className="mt-6 pt-6 border-t border-border/50">
              <p className="text-xs text-muted-foreground text-center mb-3">
                Quick Login - Click to auto-fill
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => { setEmail("admin@kps.ac.ug"); setPassword("admin123"); }}
                  className="bg-muted/50 hover:bg-primary/10 hover:border-primary/30 border border-transparent rounded-md p-2 space-y-0.5 text-left transition-colors"
                >
                  <p className="font-medium text-foreground">Admin</p>
                  <p className="text-muted-foreground">admin@kps.ac.ug</p>
                </button>
                <button
                  type="button"
                  onClick={() => { setEmail("depthead@kps.ac.ug"); setPassword("dept123"); }}
                  className="bg-muted/50 hover:bg-primary/10 hover:border-primary/30 border border-transparent rounded-md p-2 space-y-0.5 text-left transition-colors"
                >
                  <p className="font-medium text-foreground">Dept Head</p>
                  <p className="text-muted-foreground">depthead@kps.ac.ug</p>
                </button>
                <button
                  type="button"
                  onClick={() => { setEmail("teacher@kps.ac.ug"); setPassword("teacher123"); }}
                  className="bg-muted/50 hover:bg-primary/10 hover:border-primary/30 border border-transparent rounded-md p-2 space-y-0.5 text-left transition-colors"
                >
                  <p className="font-medium text-foreground">Teacher</p>
                  <p className="text-muted-foreground">teacher@kps.ac.ug</p>
                </button>
                <button
                  type="button"
                  onClick={() => { setEmail("student@kps.ac.ug"); setPassword("student123"); }}
                  className="bg-muted/50 hover:bg-primary/10 hover:border-primary/30 border border-transparent rounded-md p-2 space-y-0.5 text-left transition-colors"
                >
                  <p className="font-medium text-foreground">Student</p>
                  <p className="text-muted-foreground">student@kps.ac.ug</p>
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground">
          © 2024 Kabale Preparatory School. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;
