"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { z } from "zod";

import { useMutation } from "@tanstack/react-query";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { ArrowRight, Eye, EyeOff, Lock } from "lucide-react";

import { toast } from "sonner";

import { StaticSidebar } from "@/components/shared/side-bar-static/sidebar-static";
import {
  resetPassword,
  validateResetToken,
} from "@/features/auth/api/auth.api";

const schema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters"),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type FormValues = z.infer<typeof schema>;
const inputClass =
  "pl-10 w-full h-full bg-white border-[1.5px] rounded-[10px] p-4 text-[0.95rem] font-['DM_Sans',sans-serif] text-(--text-dark) outline-none appearance-none transition-[border-color,box-shadow] duration-200 placeholder-[#BDB8B0] focus:border-[#D6C7B3] disabled:opacity-[0.55] disabled:cursor-not-allowed border-[#DFD3C3]";

export default function ResetPassword() {
  const router = useRouter();

  const searchParams = useSearchParams();

  const token = searchParams.get("token");

  const [tokenValid, setTokenValid] = useState<boolean | null>(null);
  const displayedTokenValid = token ? tokenValid : false;

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const { mutate: validateToken } = useMutation({
    mutationFn: validateResetToken,

    onSuccess: () => {
      setTokenValid(true);
    },

    onError: () => {
      setTokenValid(false);
    },
  });

  const resetMutation = useMutation({
    mutationFn: resetPassword,

    onSuccess: () => {
      toast.success("Password updated successfully.");
      router.push("/login");
    },

    onError: () => {
      toast.error("Unable to reset password.");
    },
  });

  useEffect(() => {
    if (token) {
      validateToken({ token });
    }
  }, [token, validateToken]);

  const onSubmit = (values: FormValues) => {
    if (!token) return;

    resetMutation.mutate({
      token,
      password: values.password,
    });
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row items-center justify-between">
      <StaticSidebar />

      <div
        className="w-full lg:w-[50%] min-h-screen flex flex-col justify-center items-center px-6 py-10 md:px-8 md:py-12 relative"
        style={{
          backgroundImage:
            "linear-gradient(135deg, #FFFDF9 0%, #FFF8F1 50%, #FDF3E7 100%)",
        }}
      >
        <Image
          src="/loginglowtop.png"
          alt=""
          width={384}
          height={384}
          className="absolute top-0 right-0 pointer-events-none"
        />
        <Image
          src="/loginglowbottom.png"
          alt=""
          width={384}
          height={384}
          className="absolute bottom-0 left-0 pointer-events-none"
        />

        <div className="w-full max-w-170 animate-fade-up lg:px-12 relative">
          <Link
            href="/"
            className="flex items-center gap-1 no-underline mb-4 md:hidden"
          >
            <div className="w-7 h-7 bg-(--green-deep) rounded-md flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                className="w-3.5 h-3.5 fill-white"
              >
                <path
                  d="M12 21C12 21 3 14.5 3 8.5C3 5.46 5.46 3 8.5 3C10.24 3 11.91 3.81 13 5.08C14.09 3.81 15.76 3 17.5 3C20.54 3 23 5.46 23 8.5C23 14.5 12 21 12 21Z"
                  opacity=".3"
                />
                <path d="M9 11H11V9H13V11H15V13H13V15H11V13H9V11Z" />
              </svg>
            </div>
            <span className="font-['Playfair_Display'] text-[1.45rem] font-bold text-(--green-deep) tracking-[-0.02em]">
              Pariwaar<span className="text-(--saffron)">+</span>
            </span>
          </Link>

          <h2 className="border rounded-2xl px-4 py-1 w-fit text-sm bg-[#F6ECE1] border-[#F6ECE1] text-[#57534E] mb-4">
            🙏 With love from home
          </h2>

          {displayedTokenValid === null ? (
            <div role="status" aria-live="polite">
              <h1 className="text-[#19382F] font-poppins text-4xl lg:text-5xl font-semibold mb-4">
                Checking your reset link
              </h1>
              <p className="text-lg text-[#57534E]">
                Please wait while we verify your link.
              </p>
            </div>
          ) : !displayedTokenValid ? (
            <>
              <h1 className="text-[#19382F] font-poppins text-4xl lg:text-5xl font-semibold mb-4">
                Reset link expired
              </h1>
              <p className="mb-6 text-lg text-[#57534E]">
                This password reset link is invalid or has expired.
              </p>
              <Link
                href="/forgot-password"
                className="w-full mt-2 bg-[#19382F] hover:bg-[#3D1A04] text-white border border-[#F59E0B66]/40 rounded-[10px] py-3.5 px-4 text-[0.98rem] font-semibold font-['DM_Sans',sans-serif] cursor-pointer tracking-[0.01em] shadow-[0_4px_20px_rgba(26,60,52,0.25)] flex items-center justify-center gap-2.5 transition-[background,transform,box-shadow] duration-[200ms,150ms,200ms]"
              >
                Request another reset link
                <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="text-center mt-8 text-sm text-(--text-soft)">
                Remember your password?{" "}
                <Link
                  href="/login"
                  className="text-[#1E5646] hover:text-(--green-deep)"
                >
                  Back to sign in
                </Link>
              </p>
            </>
          ) : (
            <>
              <h1 className="text-[#19382F] font-poppins text-4xl lg:text-5xl font-semibold mb-4">
                Create a new password
              </h1>
              <p className="mb-6 text-lg text-[#57534E]">
                Enter and confirm a new password for your account.
              </p>

              <Form {...form}>
                <form
                  id="reset-password-form"
                  onSubmit={form.handleSubmit(onSubmit)}
                >
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem className="flex flex-col mb-[1.1rem]">
                        <FormLabel className="text-sm font-semibold text-(--text-mid) tracking-wide">
                          New Password
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="h-4 w-4 absolute left-[0.95rem] top-1/2 -translate-y-1/2 pointer-events-none text-[#A25528]" />
                            <input
                              {...field}
                              className={inputClass}
                              id="password"
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter your new password"
                              autoComplete="new-password"
                              disabled={resetMutation.isPending}
                              required
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setShowPassword((visible) => !visible)
                              }
                              aria-label={
                                showPassword ? "Hide password" : "Show password"
                              }
                              className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center p-1 text-(--text-soft)"
                            >
                              {showPassword ? (
                                <EyeOff className="h-5 w-5" />
                              ) : (
                                <Eye className="h-5 w-5" />
                              )}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem className="flex flex-col mb-4">
                        <FormLabel className="text-sm font-semibold text-(--text-mid) tracking-wide">
                          Confirm New Password
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="h-4 w-4 absolute left-[0.95rem] top-1/2 -translate-y-1/2 pointer-events-none text-[#A25528]" />
                            <input
                              {...field}
                              className={inputClass}
                              id="confirmPassword"
                              type={showConfirmPassword ? "text" : "password"}
                              placeholder="Confirm your new password"
                              autoComplete="new-password"
                              disabled={resetMutation.isPending}
                              required
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setShowConfirmPassword((visible) => !visible)
                              }
                              aria-label={
                                showConfirmPassword
                                  ? "Hide password"
                                  : "Show password"
                              }
                              className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center p-1 text-(--text-soft)"
                            >
                              {showConfirmPassword ? (
                                <EyeOff className="h-5 w-5" />
                              ) : (
                                <Eye className="h-5 w-5" />
                              )}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />

                  <button
                    type="submit"
                    form="reset-password-form"
                    className="w-full mt-6 bg-[#19382F] hover:bg-[#3D1A04] text-white border border-[#F59E0B66]/40 rounded-[10px] py-3.5 px-4 text-[0.98rem] font-semibold font-['DM_Sans',sans-serif] cursor-pointer tracking-[0.01em] shadow-[0_4px_20px_rgba(26,60,52,0.25)] flex items-center justify-center gap-2.5 transition-[background,transform,box-shadow] duration-[200ms,150ms,200ms]"
                    disabled={resetMutation.isPending}
                  >
                    {resetMutation.isPending ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Updating password...
                      </>
                    ) : (
                      <>
                        Update password
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </Form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
