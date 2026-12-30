"use client";

import type React from "react";
import { useState } from "react";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";
import { triggerDummyDownload } from "@/lib/download";

export default function LoginSection() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const switchMode = (nextMode: "signin" | "signup") => {
    setMode(nextMode);
    setFeedback(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "signup" && password !== confirmPassword) {
      setFeedback("Passwords do not match. Please try again.");
      return;
    }
    setFeedback(
      mode === "signin"
        ? "Signed in successfully."
        : "Account created successfully. You can now sign in."
    );
  };

  return (
    <section className="py-16 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-xl flex flex-col md:flex-row">
          {/* Left side - Clean light-themed image */}
          <div className="w-full md:w-1/2 bg-gradient-to-br from-[#f4f8ff] via-white to-[#e8f1ff] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="relative w-full aspect-[4/3] md:aspect-auto md:flex-1 min-h-[260px] rounded-xl overflow-hidden shadow-sm border border-[#d6e4f7]">
              <Image
                src="/images/blogpage/1.png"
                alt="Professionals collaborating during skill evaluation"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-[#00418d] mb-1">
                Authenticate Skills with Confidence
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Access secure testing centers, verified reports, and streamlined
                hiring tools from one place.
              </p>
            </div>
          </div>

          {/* Right side - Sign In / Sign Up Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 flex items-center">
            <div className="w-full">
              {/* Mode Toggle Tabs */}
              <div className="grid grid-cols-2 bg-white/10 rounded-lg p-1 mb-6">
                <button
                  type="button"
                  onClick={() => switchMode("signin")}
                  className={`py-2 rounded-md text-sm font-semibold transition-colors ${
                    mode === "signin"
                      ? "bg-white text-[#00418d] shadow-sm"
                      : "text-blue-100 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("signup")}
                  className={`py-2 rounded-md text-sm font-semibold transition-colors ${
                    mode === "signup"
                      ? "bg-white text-[#00418d] shadow-sm"
                      : "text-blue-100 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <h2 className="text-xl font-bold text-white mb-6">
                {mode === "signin"
                  ? "Sign in to SkillKwiz"
                  : "Create your SkillKwiz account"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "signup" && (
                  <div>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                    />
                  </div>
                )}

                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  />
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full bg-gray-100 text-gray-800 p-3 pr-10 rounded-md focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {mode === "signup" && (
                  <div>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Confirm Password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                    />
                  </div>
                )}

                {mode === "signin" && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center text-white">
                      <input type="checkbox" className="h-4 w-4 mr-2" />
                      Remember me
                    </label>
                    <a
                      href="#download-password-guide"
                      onClick={(e) => {
                        e.preventDefault();
                        triggerDummyDownload(
                          "SkillKwiz_Password_Reset_Guide.pdf",
                          "SkillKwiz - Password Reset Guide"
                        );
                      }}
                      className="text-blue-100 hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </a>
                  </div>
                )}

                {feedback && (
                  <p className="text-sm text-center bg-white/15 text-white rounded-md py-2 px-3">
                    {feedback}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-semibold hover:bg-opacity-90 transition-all"
                >
                  {mode === "signin" ? "Sign In" : "Create Account"}
                </button>

                <div className="text-center text-sm text-blue-100 pt-1">
                  {mode === "signin" ? (
                    <p>
                      Don&apos;t have an account?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("signup")}
                        className="text-[#f6c648] font-semibold hover:underline"
                      >
                        Sign Up
                      </button>
                    </p>
                  ) : (
                    <p>
                      Already have an account?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("signin")}
                        className="text-[#f6c648] font-semibold hover:underline"
                      >
                        Sign In
                      </button>
                    </p>
                  )}
                </div>

                {mode === "signin" && (
                  <div className="text-center text-white pt-2">
                    <p className="mb-2 text-xs text-blue-100">
                      — Or Login with —
                    </p>
                    <div className="flex justify-center space-x-4">
                      <button
                        type="button"
                        aria-label="Continue with Google"
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                            fill="white"
                          />
                          <path
                            d="M17.2 10.8H12.8V7.2H11.2V10.8H6.8V12.4H11.2V16H12.8V12.4H17.2V10.8Z"
                            fill="#DB4437"
                          />
                        </svg>
                      </button>
                      <button
                        type="button"
                        aria-label="Continue with Apple"
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M17.0532 12.5282C17.0699 14.0268 17.6762 15.4512 18.7212 16.4962C18.7678 16.5428 18.7911 16.6077 18.7857 16.6733C18.5987 17.6267 18.2697 18.5467 17.8122 19.3992C17.4222 20.1372 16.5372 21.0792 15.6392 21.0852C14.8042 21.0912 14.5022 20.6142 13.5372 20.6142C12.5722 20.6142 12.2342 21.0672 11.4522 21.0912C10.6042 21.1152 9.63221 20.0702 9.23421 19.3362C8.0022 17.3882 7.0252 13.7852 8.3042 11.3582C8.9342 10.1522 10.1042 9.3882 11.3642 9.3642C12.1762 9.3402 12.9342 9.8702 13.4582 9.8702C13.9822 9.8702 14.9232 9.2342 15.9192 9.3402C16.7372 9.3882 17.4702 9.7782 17.9822 10.4022C17.9941 10.4156 18.0026 10.4319 18.0069 10.4496C18.0112 10.4673 18.0111 10.4857 18.0067 10.5033C17.7647 11.1953 17.0622 12.0073 17.0532 12.5282Z"
                            fill="black"
                          />
                          <path
                            d="M15.0002 8.0002C15.0002 7.0722 14.6372 6.1802 14.0002 5.5372C13.3692 4.9002 12.4862 4.5312 11.5702 4.5002C11.5522 4.5002 11.5342 4.5092 11.5222 4.5212C11.5102 4.5332 11.5042 4.5512 11.5042 4.5692V4.5692C11.5042 5.4872 11.8672 6.3792 12.5042 7.0222C13.1352 7.6592 14.0182 8.0282 14.9342 8.0592C14.9522 8.0592 14.9702 8.0502 14.9822 8.0382C14.9942 8.0262 15.0002 8.0082 15.0002 7.9902V8.0002Z"
                            fill="black"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
