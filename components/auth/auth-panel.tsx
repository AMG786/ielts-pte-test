"use client";

import { useActionState } from "react";
import { LogIn, UserPlus } from "lucide-react";
import { signInAction, signUpAction } from "@/lib/actions/auth-actions";
import type { AuthFormState } from "@/lib/types/domain";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const initialState: AuthFormState = {
  ok: false,
  message: "",
};

export function AuthPanel() {
  const [signInState, signInFormAction, signInPending] = useActionState(
    signInAction,
    initialState,
  );
  const [signUpState, signUpFormAction, signUpPending] = useActionState(
    signUpAction,
    initialState,
  );

  return (
    <div className="space-y-4">
      <div className="grid items-start gap-6 xl:grid-cols-[1.15fr_1fr]">
        <Card className="relative overflow-hidden border-slate-200/60 bg-gradient-to-br from-white via-indigo-50/15 to-indigo-50/5 shadow-lg transition-all hover:shadow-xl hover:border-indigo-200/40 duration-300">
          <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-indigo-100/20 blur-3xl" />
          <CardHeader className="relative space-y-3 p-6 pb-3">
            <Badge className="w-fit bg-indigo-100 text-indigo-700 font-medium">Sign In</Badge>
            <CardTitle className="flex items-center gap-4 text-3xl font-bold text-slate-900">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 to-indigo-50 shadow-md">
                <LogIn className="h-6 w-6 text-indigo-700" strokeWidth={2.5} />
              </span>
              Welcome back
            </CardTitle>
            <CardDescription className="text-sm leading-relaxed text-slate-600">
              Continue to your dashboard, module progress, and adaptive study
              recommendations.
            </CardDescription>
          </CardHeader>
          <CardContent className="relative space-y-3 p-6 pt-2">
            <form action={signInFormAction} className="space-y-3">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-800">
                  Email address
                </label>
                <Input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="border-slate-200/80 bg-white/90 backdrop-blur-sm transition-all focus:border-indigo-400 focus:bg-white focus:ring-indigo-400/20"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-800">
                  Password
                </label>
                <Input
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  className="border-slate-200/80 bg-white/90 backdrop-blur-sm transition-all focus:border-indigo-400 focus:bg-white focus:ring-indigo-400/20"
                  required
                />
              </div>
              <Button
                type="submit"
                disabled={signInPending}
                className="w-full bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-semibold shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-indigo-600 transition-all duration-200 disabled:opacity-70"
              >
                {signInPending ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Signing in...
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <LogIn className="h-5 w-5" strokeWidth={2} />
                    Sign In
                  </span>
                )}
              </Button>
              {signInState.message ? (
                <div
                  className={`rounded-lg p-4 text-sm font-medium border animate-in fade-in duration-300 ${signInState.ok ? "bg-emerald-50 text-emerald-700 border-emerald-200/50" : "bg-rose-50 text-rose-700 border-rose-200/50"}`}
                >
                  <span className="flex items-center gap-2">
                    {signInState.ok ? "✓" : "⚠"} {signInState.message}
                  </span>
                </div>
              ) : null}
            </form>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-slate-200/60 bg-gradient-to-br from-white via-cyan-50/15 to-cyan-50/5 shadow-lg transition-all hover:shadow-xl hover:border-cyan-200/40 duration-300">
          <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-cyan-100/20 blur-3xl" />
          <CardHeader className="relative space-y-3 p-6 pb-3">
            <Badge
              className="w-fit bg-cyan-100 text-cyan-700 font-medium"
              variant="secondary"
            >
              Create Account
            </Badge>
            <CardTitle className="flex items-center gap-4 text-3xl font-bold text-slate-900">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-100 to-cyan-50 shadow-md">
                <UserPlus className="h-6 w-6 text-cyan-700" strokeWidth={2.5} />
              </span>
              Start with TestReckon
            </CardTitle>
            <CardDescription className="text-sm leading-relaxed text-slate-600">
              Set your profile and start with a guided IELTS preparation path.
            </CardDescription>
          </CardHeader>
          <CardContent className="relative space-y-3 p-6 pt-2">
            <form action={signUpFormAction} className="space-y-3">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-800">
                  Full name
                </label>
                <Input
                  name="fullName"
                  placeholder="Your full name"
                  className="border-slate-200/80 bg-white/90 backdrop-blur-sm transition-all focus:border-cyan-400 focus:bg-white focus:ring-cyan-400/20"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-800">
                  Email address
                </label>
                <Input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="border-slate-200/80 bg-white/90 backdrop-blur-sm transition-all focus:border-cyan-400 focus:bg-white focus:ring-cyan-400/20"
                  required
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-800">
                    Password
                  </label>
                  <Input
                    name="password"
                    type="password"
                    placeholder="Min 8 chars"
                    className="border-slate-200/80 bg-white/90 backdrop-blur-sm transition-all focus:border-cyan-400 focus:bg-white focus:ring-cyan-400/20"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-800">
                    Confirm password
                  </label>
                  <Input
                    name="confirmPassword"
                    type="password"
                    placeholder="Re-enter"
                    className="border-slate-200/80 bg-white/90 backdrop-blur-sm transition-all focus:border-cyan-400 focus:bg-white focus:ring-cyan-400/20"
                    required
                  />
                </div>
              </div>
              <Button
                type="submit"
                disabled={signUpPending}
                className="w-full bg-gradient-to-r from-cyan-600 to-cyan-500 text-white font-semibold shadow-lg hover:shadow-xl hover:from-cyan-700 hover:to-cyan-600 transition-all duration-200 disabled:opacity-70"
              >
                {signUpPending ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Creating account...
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <UserPlus className="h-5 w-5" strokeWidth={2} />
                    Create Account
                  </span>
                )}
              </Button>
              {signUpState.message ? (
                <div
                  className={`rounded-lg p-4 text-sm font-medium border animate-in fade-in duration-300 ${signUpState.ok ? "bg-emerald-50 text-emerald-700 border-emerald-200/50" : "bg-rose-50 text-rose-700 border-rose-200/50"}`}
                >
                  <span className="flex items-center gap-2">
                    {signUpState.ok ? "✓" : "⚠"} {signUpState.message}
                  </span>
                </div>
              ) : null}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
