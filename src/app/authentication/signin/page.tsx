"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { IconPatternLogin, IconPatternLogin2, IconEye, IconEyeOff } from "../icons";
import { setCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import { LoadingSpiner } from "@/components/Kepengurusan/icons";
import VerifyOtpLogin from "@/components/Authentication/verify-otp";

const validatePassword = (password: string) => {
  const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d@!#%^&*()_+=-]{8,}$/;
  return passwordRegex.test(password);
};

const validateEmail = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const SignIn: React.FC = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [emailBorderColor, setEmailBorderColor] = useState("border-gray-300");
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [userData, setUserData] = useState<{ email: string; sessionId: string } | null>(null);

  useEffect(() => {
    if (email && !validateEmail(email)) {
      setEmailBorderColor("border-primary");
    } else {
      setEmailBorderColor("border-gray-300");
    }
  }, [email]);

  const handleTogglePasswordVisibility = () => {
    setShowPassword((prevState) => !prevState);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError("");
    setPasswordError("");
    setError("");

    if (!email) {
      setEmailError("Email tidak boleh kosong.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/brnr/v-1/administrator/auth/login-panel`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Login gagal.");
      }

      const data = await response.json();
      console.log("Response data:", data);

      if (data.data?.token) {
        // Simpan token dan redirect ke dashboard
        setCookie("token", data.data.token);
        router.push("/dashboard");
      } else if (data.data?.sessionId) {
        // Simpan sessionId untuk verifikasi OTP
        setUserData(data.data);
        setShowOTPModal(true);
      } else {
        setError("Terjadi kesalahan saat memproses login.");
      }
    } catch (err: any) {
      setError(err.message || "Login gagal.");
    } finally {
      setLoading(false);
    }
  };

  const isButtonDisabled = !email || !validateEmail(email) || !password || loading;

  return (
    <>
      {showOTPModal ? (
        <VerifyOtpLogin
          email={userData?.email || ""} // Kirim email ke komponen OTP
          sessionId={userData?.sessionId || ""}
          onClose={() => setShowOTPModal(false)} // Fungsi untuk menutup modal OTP
        />
      ) : (
        <section className="bg-white text-primarydark ">
          <div className="fixed hidden sm:block z-10 ">
            <IconPatternLogin />
          </div>
          <div className="flex flex-col items-center justify-center px-4 py-4 mx-auto md:h-screen h-screen lg:py-0 ">
            <div className="w-full  z-50 bg-white rounded-2xl border md:mt-0 sm:max-w-md xl:p-0">
              <div className="p-4 sm:p-8">
                <Link href="#" className="flex items-center justify-center mb-4 text-2xl font-semibold">
                  <Image className="mr-2" src="/images/logo/logo-perisai-ktad.svg" alt="logo" width={100} height={100} />
                </Link>
                <h1 className="text-center text-xl font-bold leading-tight tracking-tight md:text-2xl">Masuk</h1>
                <p className="text-center text-[13px] mb-4 font-light text-[#A1A1A1] ">
                  Silakan masuk untuk memulai dan eksplorasi <br /> semua dashboard kami
                </p>
                {error && <p className="text-red-500 mb-4">{error}</p>}
                <form className="space-y-4  md:space-y-6" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="email" className="block mb-1 text-sm font-medium">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`bg-[#EDEDED78] rounded-lg  block w-full p-3 placeholder:text-sm outline-none ${emailBorderColor}`}
                      placeholder="Masukkan Email"
                      required
                    />
                    {emailError && <p className="text-red-500 phone:text-[9px] text-sm mt-1">{emailError}</p>}
                  </div>
                  <div>
                    <label htmlFor="password" className="block mb-1 text-sm font-medium">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Masukkan Password"
                        className={`bg-[#EDEDED78] rounded-lg  block w-full p-3 placeholder:text-sm outline-none ${passwordError ? "border-red-600" : ""}`}
                        required
                      />
                      <button type="button" onClick={handleTogglePasswordVisibility} className="absolute inset-y-0 right-3 flex items-center">
                        {showPassword ? <IconEyeOff /> : <IconEye />}
                      </button>
                    </div>
                    {passwordError && <p className="text-red-500 text-sm mt-1">{passwordError}</p>}
                  </div>

                  <button
                    type="submit"
                    className={`w-full text-white bg-primary2 hover:opacity-50  font-medium rounded-lg text-sm px-5 py-3 text-center flex justify-center ${isButtonDisabled ? "bg-slate-100 cursor-not-allowed" : ""} disabled:bg-[#F3F4F8] disabled:text-gray-400`}>
                    {loading ? <LoadingSpiner /> : "Masuk"}
                  </button>
                </form>
              </div>
            </div>
            <div className="fixed bottom-0 right-0 hidden sm:block z-10">
              <IconPatternLogin2 />
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default SignIn;
