import { Separator } from "@/components/ui/separator";
import { Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function StaticSidebar() {
  return (
    <div
      className="w-full lg:w-[50%] self-stretch min-h-screen flex flex-col justify-center gap-24 py-8 px-8 lg:px-12 2xl:px-24 bg-no-repeat bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/loginbg.png')",
      }}
    >
      <Link href="/" className="flex items-center gap-1">
        <Image src={"/logo.png"} alt="Logo" width={40} height={40} />
        <span className="flex gap-1 items-baseline text-2xl lg:text-3xl text-white font-bold">
          Pariwaar <Plus size={18} className="text-[#FDE68A]" />
        </span>
      </Link>

      <div className="space-y-5">
        <h1 className="text-5xl xl:text-6xl 2xl:text-7xl font-poppins max-w-2xl font-medium text-white">
          Care that travels{" "}
          <span className="text-[#FDE68A] italic">every distance.</span>
        </h1>
        <p className="text-lg text-[#E7E5E4E5]/90">
          Connecting Nepali families abroad with real-time health monitoring,
          companion visits, and peace of mind — for{" "}
          <span className="text-[#FDE68A]">आमाबुवा</span> back home.
        </p>

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3 border border-[#FFFFFF]/15 p-3 rounded-xl bg-[#FFFFFF1A] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] backdrop-blur-xl">
            <Image src="/loginfamily.png" alt="Logo" width={40} height={40} />
            <p className="text-white">
              <span className="font-semibold">2,400+ NRN Families</span> Across
              18 countries worldwide
            </p>
          </div>
          <div className="flex items-center gap-3 border border-[#FFFFFF]/15 p-3 rounded-xl bg-[#FFFFFF1A] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] backdrop-blur-xl">
            <Image src="/loginhospital.png" alt="Logo" width={40} height={40} />
            <p className="text-white">
              <span className="font-semibold">14 Cities in Nepal</span> With
              trained care companions
            </p>
          </div>
          <div className="flex items-center gap-3 border border-[#FFFFFF]/15 p-3 rounded-xl bg-[#FFFFFF1A] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] backdrop-blur-xl">
            <Image src="/loginthunder.png" alt="Logo" width={40} height={40} />
            <p className="text-white">
              <span className="font-semibold">24/7 Emergency Response</span>{" "}
              Average 8-minute dispatch time
            </p>
          </div>
        </div>

        <Separator />

        <p className="text-[#D6D3D1B2]">
          &copy; 2025 Pariwaar Plus Pvt. Ltd. · Registered in Nepal{" "}
        </p>
      </div>
    </div>
  );
}
