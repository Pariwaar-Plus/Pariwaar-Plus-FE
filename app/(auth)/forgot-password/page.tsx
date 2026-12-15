"use client";

import { StaticSidebar } from "@/components/shared/side-bar-static/sidebar-static";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { forgotPassword } from "@/features/auth/api/auth.api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

const inputClass =
  "pl-10 w-full h-full bg-white border-[1.5px] rounded-[10px] p-4 text-[0.95rem] font-['DM_Sans',sans-serif] text-(--text-dark) outline-none appearance-none transition-[border-color,box-shadow] duration-200 placeholder-[#BDB8B0] focus:border-[#D6C7B3] disabled:opacity-[0.55] disabled:cursor-not-allowed border-[#DFD3C3]";

const forgotPasswordSchema = z.object({
  email: z.email("Please enter a valid email address"),
});

type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPassword() {
  const form = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const forgotPasswordMutation = useMutation({
    mutationFn: forgotPassword,
    onSuccess: () => {
      toast.success(
        "If an account exists, a password reset link has been sent.",
      );
    },
    onError: () => {
      toast.error("Something went wrong.");
    },
  });
  const handleSubmit = (values: ForgotPasswordForm) => {
    forgotPasswordMutation.mutate(values);
  };
  return (
    <>
      <div className="min-h-screen flex flex-col lg:flex-row items-center justify-between">
        {/* ── LEFT PANEL ── */}
        <StaticSidebar />

        {/* ── RIGHT PANEL ── */}
        <div
          className="w-full lg:w-[50%] min-h-screen flex flex-col justify-center md:justify-center items-center px-6 py-10 md:px-8 md:py-12 relative"
          style={{
            backgroundImage:
              "linear-gradient(135deg, #FFFDF9 0%, #FFF8F1 50%, #FDF3E7 100%)",
          }}
        >
          <Image
            src="/loginglowtop.png"
            alt="Logo"
            width={384}
            height={384}
            className="absolute top-0 right-0"
          />
          <Image
            src="/loginglowbottom.png"
            alt="Logo"
            width={384}
            height={384}
            className="absolute bottom-0 left-0"
          />
          <div className="w-full max-w-170 animate-fade-up lg:px-12">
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

            <h1 className="text-[#19382F] font-poppins text-4xl lg:text-5xl 2xl:text-6xl font-semibold mb-4">
              Reset your password
            </h1>
            <p className="mb-2 text-lg">
              Enter your email and we&apos;ll send you a link to reset your
              password.
            </p>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-2 w-2 rounded-full bg-[#9B6040]"></div>
              <small className="italic text-[#9B6040]">
                Keeping you close to Aama & Buwa.
              </small>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)}>
                {/* Email */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="flex flex-col gap-[0.45rem] mb-[1.1rem]">
                      <FormLabel className="text-sm font-semibold text-(--text-mid) tracking-wide">
                        Email Address
                      </FormLabel>

                      <FormControl>
                        <div className="relative">
                          <Mail className="h-4 w-4 absolute left-[0.95rem] top-1/2 -translate-y-1/2 pointer-events-none flex items-center text-[#A25528]" />

                          <input
                            {...field}
                            className={inputClass}
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            disabled={forgotPasswordMutation.isPending}
                            required
                          />
                        </div>
                      </FormControl>

                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                <button
                  type="submit"
                  className="w-full mt-6 bg-[#19382F] hover:bg-[#3D1A04] text-white border border-[#F59E0B66]/40 rounded-[10px] py-3.5 px-4 text-[0.98rem] font-semibold font-['DM_Sans',sans-serif] cursor-pointer tracking-[0.01em] shadow-[0_4px_20px_rgba(26,60,52,0.25)] flex items-center justify-center gap-2.5 transition-[background,transform,box-shadow] duration-[200ms,150ms,200ms]"
                  disabled={forgotPasswordMutation.isPending}
                >
                  {forgotPasswordMutation.isPending ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending link...
                    </>
                  ) : (
                    <>
                      Send Reset Link
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </Form>
            <div className="flex mt-6 items-center justify-center">
              <ArrowLeft className="w-4 h-4 text-[#1E5646]" />
              <Link
                href="/login"
                className="ml-1 text-center text-sm text-[#1E5646] no-underline font-medium transition-colors duration-200 hover:text-(--green-deep)"
              >
                Back to sign in
              </Link>
            </div>
            <p className="text-center mt-8 text-sm text-(--text-soft)">
              New to Pariwaar+? <a href="#">Contact us to get started</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
