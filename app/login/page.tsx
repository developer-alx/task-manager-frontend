"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/src/hooks/useAuth";

import { AuthCard } from "@/src/components/ui/AuthCard";
import { Input } from "@/src/components/ui/Input";
import { Label } from "@/src/components/ui/Label";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    try {
      await login(email, password);

      router.push("/dashboard");
    } catch (error) {
      console.error(error);

      alert("Falha no login");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 py-10 text-slate-100">
      <div className="w-full max-w-md">
        <AuthCard
          title="Bem-vindo de volta"
          description="Use seu e-mail e senha para acessar sua conta."
          submitLabel="Entrar"
          onSubmit={handleLogin}
        >
          <div className="grid gap-2">
            <Label htmlFor="email" className="text-sm font-medium text-slate-200">
              E-mail
            </Label>

            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="rounded-xl border-slate-700 bg-slate-950/80 text-slate-100 placeholder:text-slate-500 focus-visible:ring-blue-500"
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="password" className="text-sm font-medium text-slate-200">
              Senha
            </Label>

            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="rounded-xl border-slate-700 bg-slate-950/80 text-slate-100 placeholder:text-slate-500 focus-visible:ring-blue-500"
              required
            />
          </div>
        </AuthCard>
      </div>
    </main>
  );
}