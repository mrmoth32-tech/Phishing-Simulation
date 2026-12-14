"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import AuthField from "@/components/auth/AuthField";
import Image from "next/image";


// All words in one place, easy to change
const T = {
  title: "สร้างบัญชีใหม่",
  subtitle: "เพื่อเริ่มฝึกรับมือฟิชชิ่ง",
  name: "ชื่อ",
  email: "อีเมล",
  password: "รหัสผ่าน",
  hint: "อย่างน้อย 8 ตัวอักษร",
  submit: "สร้างบัญชี",
  submitting: "กำลังสร้างบัญชี...",
  or: "หรือ",
  haveAccount: "มีบัญชีอยู่แล้ว?    ",
  login: "เข้าสู่ระบบ",
  show: "แสดงรหัสผ่าน",
  hide: "ซ่อนรหัสผ่าน",
  generic: "เกิดข้อผิดพลาด ลองใหม่อีกครั้ง",
};

// The server sends English messages. Show them in Thai.
const SERVER_ERRORS: Record<string, string> = {
  "All fields required": "กรุณากรอกข้อมูลให้ครบ",
  "Name must be 1-50 characters": "ชื่อต้องมี 1-50 ตัวอักษร",
  "Invalid email": "รูปแบบอีเมลไม่ถูกต้อง",
  "Password must be 8-72 characters": "รหัสผ่านต้องมี 8-72 ตัวอักษร",
  "Email already in use": "อีเมลนี้ถูกใช้งานแล้ว",
};

// Keep this the same line as in app/login/page.tsx
const HEADING = { fontFamily: '"happy", var(--font-thai), sans-serif' };

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), password }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setLoading(false);
        setError(SERVER_ERRORS[data?.error] ?? T.generic);
        return;
      }

      // Account created: log in right away, no need to type it again.
      // New accounts are always USER, so they go to the dashboard.
      const login = await signIn("credentials", {
        email: email.trim(),
        password,
        redirect: false,
      });
      router.push(login?.error ? "/login" : "/dashboard");
    } catch {
      setLoading(false);
      setError(T.generic);
    }
  }

  return (
    <main className="relative min-h-[100dvh] overflow-hidden bg-slate-950 text-white">
      <div className="relative z-10 flex min-h-[100dvh] items-center justify-center p-4">

        {/*main wrapper holds all three elements*/}
        <div
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "420px",
          }}>

          {/*hook*/}
          <Image
            src="/images/hook.png"
            alt="Fishing hook"
            width={100}
            height={180}
            style={{
              position: "absolute",
              top: "-120px",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 1,
              objectFit: "contain",
            }}
          />

          {/*  card */}
          <div className="relative w-full max-w-[420px] rounded-[28px] bg-slate-900 px-7 py-10 shadow-[0_30px_70px_rgba(28,43,74,0.15)] sm:px-10">
            {/* Name */}
            <div className="mt-5 happy-font text-center"
              style={HEADING}>
              <p className="text-[40px] font-normal leading-none">
                <span >Phishing</span>
                <span className="text-[#E8B84B]">Simulation</span>
              </p>
            </div>

            {/* Title */}
            <h1
              className="mt-5 text-center text-[24px] font-bold leading-tight">
              {T.title}
            </h1>
            <p className="mt-1 text-center text-sm">
              {T.subtitle}
            </p>

            {/*Field */}
            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <AuthField
                id="name"
                label={T.name}
                type="text"
                value={name}
                onChange={setName}
                icon={User}
                placeholder={T.name}
                autoComplete="name"
              />

              <AuthField
                id="email"
                label={T.email}
                type="email"
                value={email}
                onChange={setEmail}
                icon={Mail}
                placeholder={T.email}
                autoComplete="email"
                inputMode="email"
              />

              <AuthField
                id="password"
                label={T.password}
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={setPassword}
                icon={Lock}
                placeholder={T.password + T.hint}
                autoComplete="new-password"
                minLength={8}
                trailing={
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? T.hide : T.show}
                    aria-pressed={showPassword}
                    className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#F3EFE4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B84B]"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />

              {error && (
                <p
                  role="alert"
                  className="rounded-2xl bg-[#FDECEA] px-4 py-3 text-sm text-[#B3261E]"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1F2A6B] text-base font-semibold text-white transition-colors hover:bg-[#14213D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B84B] focus-visible:ring-offset-2 disabled:opacity-60">

                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    {T.submitting}
                  </>
                ) : (
                  <>
                    {T.submit}
                  </>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-slate-500 text-sm">
              {T.haveAccount}
              <Link
                href="/login" className=" text-[16px] text-blue-400 hover:underline">
                {T.login}
              </Link>
            </p>

            {/* cover */}
            <div className="bg-slate-900"
              style={{
                position: "absolute",
                top: "0px",
                left: "45%",
                transform: "translateX(-50%)",
                width: "55px",
                height: "40px",


                zIndex: 2,
              }} />
          </div>
        </div>
      </div>

    </main>
  );
}
