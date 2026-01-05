"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { IconPatternLogin, IconPatternLogin2 } from "@/app/authentication/icons";
import { LoadingSpiner } from "@/components/Kepengurusan/icons";
import { setCookie } from "cookies-next";
import { useRouter } from "next/navigation";

interface VerifyOtpLoginProps {
  email: string;
  sessionId: string;
  onClose: () => void;
}

const VerifyOtpLogin: React.FC<VerifyOtpLoginProps> = ({ email, sessionId, onClose }) => {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return; // Hanya angka 0-9 yang diperbolehkan
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");

    // Pindah ke input berikutnya jika ada nilai
    if (value && index < otp.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmitOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalOtp = otp.join("");
    if (finalOtp.length !== otp.length) {
      setError("Harap isi kode OTP dengan lengkap.");
      return;
    }
    setLoading(true);

    try {
      const otpNumber = Number(finalOtp);
      if (isNaN(otpNumber)) {
        setError("Kode OTP harus berupa angka.");
        return;
      }

      // Kirim request ke backend
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/brnr/v-1/administrator/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kode_otp: otpNumber, session_id: sessionId }),
      });

      if (!response.ok) throw new Error("Verifikasi OTP gagal.");

      const data = await response.json();

      if (data && data.data.token) {
        setCookie("token", data.data.token, { path: "/" });
        router.push("/dashboard");
        window.location.reload();
      } else {
        setError("Token tidak ditemukan.");
      }
    } catch (err: any) {
      setError(err.message || "Kode OTP salah.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer); // Bersihkan interval saat unmount
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <>
      <section className="bg-white text-primarydark">
        <div className="fixed hidden sm:block z-10">
          <IconPatternLogin />
        </div>
        <div className="flex flex-col items-center justify-center px-4 py-4 mx-auto md:h-screen h-screen lg:py-0">
          <div className="w-full z-50 bg-white rounded-2xl border md:mt-0 sm:max-w-md xl:p-0">
            <div className="p-4 sm:p-8">
              <Link href="#" className="flex items-center justify-center mb-4 text-2xl font-semibold">
                <Image className="mr-2" src="/images/logo/logo-perisai-ktad.svg" alt="logo" width={100} height={100} />
              </Link>
              <h1 className="text-center text-xl font-bold leading-tight tracking-tight md:text-2xl">Verifikasi Kode OTP</h1>
              <p className="text-center text-[13px] mb-4 font-light text-[#A1A1A1]">
                Kami telah mengirimkan kode OTP ke email <br /> {email}
              </p>

              <form className="space-y-4 md:space-y-6" onSubmit={handleSubmitOTP}>
                <div>
                  <div className="flex justify-center gap-3 mb-4">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        ref={(el: any) => (inputRefs.current[index] = el)}
                        type="text"
                        value={digit}
                        onChange={(e) => handleChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        maxLength={1}
                        className="w-14 h-14 text-center text-lg border rounded-lg outline-none focus:ring-2 focus:ring-primary2"
                      />
                    ))}
                  </div>
                </div>

                {error && <p className="text-red-500 mb-2 text-center">{error}</p>}
                <p className="text-center text-sm font-medium mt-2">{formatTime(timeLeft)} s</p>

                <button
                  type="submit"
                  className={`w-full text-white font-medium rounded-lg text-sm px-5 py-3 text-center flex justify-center ${otp.includes("") ? "bg-slate-100 cursor-not-allowed" : "bg-primary2 hover:opacity-50"}`}
                  disabled={otp.includes("")}>
                  {loading ? <LoadingSpiner /> : "Kirim Kode OTP"}
                </button>
              </form>
              <button onClick={onClose} className="w-full text-primary2 hover:opacity-50 font-medium rounded-lg text-sm px-5 py-3 text-center mt-3">
                Kembali ke Login
              </button>
            </div>
          </div>
          <div className="fixed bottom-0 right-0 hidden sm:block z-10">
            <IconPatternLogin2 />
          </div>
        </div>
      </section>
    </>
  );
};

export default VerifyOtpLogin;
