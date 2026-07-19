import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAccountStore } from "@/store/AccountStore";
import { useNavigate } from "react-router-dom";

import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { KeyRound, Mail, Loader2, AlertCircle } from "lucide-react";

import logoWithPurple from "@/assets/logowithpurple.svg";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

export default function LoginPage() {
  const navigate = useNavigate();
  const { loginAdmin } = useAccountStore();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof loginSchema>) => {
    setLoading(true);
    setErrorMsg("");

    try {
      console.log("Sending login request to Firebase for:", values.email);

      const userCredential = await signInWithEmailAndPassword(auth, values.email, values.password);
      const firebaseToken = await userCredential.user.getIdToken();

      await loginAdmin(firebaseToken);
      navigate("/", { replace: true });
    } catch (error: any) {
      console.error("Login Error:", error);

      if (
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password" ||
        error.code === "auth/invalid-credential"
      ) {
        setErrorMsg("Invalid email or password. Please try again.");
      } else {
        setErrorMsg(error.message || "An error occurred during login. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-slate-950 p-4 font-sans antialiased relative overflow-hidden">
      <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-indigo-500/10 blur-[128px]" />
      <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-purple-500/10 blur-[128px]" />

      <div className="w-full max-w-sm flex flex-col items-center relative z-10 mt-10 mb-10">
        <Card className="w-full bg-slate-900/60 border border-slate-800 shadow-2xl rounded-lg p-6 backdrop-blur-md">
          <CardContent className="p-0 flex flex-col items-center">
            {/* লোগো বক্স */}
            <div className="bg-white px-4 py-2 rounded-md shadow-lg border border-slate-100 flex items-center justify-center mb-8">
              <img src={logoWithPurple} alt="Card Brand Logo" className="h-10 w-auto object-contain" />
            </div>

            <p className="text-[13px] text-slate-400 font-medium max-w-xs mx-auto leading-relaxed text-center mb-6">
              Manage inventory, process sales, and analyze performance effortlessly.
            </p>

            <div className="space-y-1 text-center mb-6">
              <h3 className="text-base font-bold text-slate-200">Login to your account</h3>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 w-full">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-[10px] font-bold text-slate-400 flex items-center gap-2 tracking-wider uppercase">
                        <Mail className="h-3.5 w-3.5 text-slate-500" />
                        Work Email
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="admin@inventra.com"
                          {...field}
                          disabled={loading}
                          className="h-11 rounded-xl bg-slate-100 border-none text-slate-900 px-4 focus:ring-2 focus:ring-indigo-500/20 text-sm font-medium w-full"
                        />
                      </FormControl>
                      <FormMessage className="text-xs font-semibold text-red-400" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-[10px] font-bold text-slate-400 flex items-center gap-2 tracking-wider uppercase">
                        <KeyRound className="h-3.5 w-3.5 text-slate-500" />
                        Access Password
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="••••••••"
                          {...field}
                          disabled={loading}
                          className="h-11 rounded-xl bg-slate-100 border-none text-slate-900 px-4 focus:ring-2 focus:ring-indigo-500/20 text-sm font-medium w-full"
                        />
                      </FormControl>
                      <FormMessage className="text-xs font-semibold text-red-400" />
                    </FormItem>
                  )}
                />

                {errorMsg && (
                  <div className="flex items-center gap-2.5 p-3 rounded-xl border border-red-500/20 bg-red-500/10 text-xs font-semibold text-red-400 shadow-sm">
                    <AlertCircle className="h-4 w-4 text-red-400 flex-shrink-0" />
                    <p>{errorMsg}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full h-11 mt-2 rounded-xl text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20 transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98]"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Authenticating...
                    </>
                  ) : (
                    "Log In"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="mt-8 text-center text-xs text-slate-600 font-medium">
          © 2026 Inventra Ltd. All rights reserved.
        </div>
      </div>
    </div>
  );
}
