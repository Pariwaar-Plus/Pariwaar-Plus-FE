// app/page.tsx
"use client";

import { useEffect, useState } from "react";
import { ContainerWrapper } from "@/components/shared/container-wrapper/ContainerWrapper";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { type CarouselApi } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Separator } from "@/components/ui/separator";
import {
  ArrowRight,
  ArrowUp,
  HouseHeart,
  MessageSquareHeart,
  Plus,
  Siren,
  Smartphone,
  Star,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MobileNavbar } from "@/components/shared/mobile-navbar/MobileNavbar";
import { Button } from "@/components/ui/button";
import {
  ScrollReveal,
  ScrollStagger,
  ScrollItem,
} from "@/components/shared/scrolled-reveal/ScrollReveal";

const HowItWorksList = [
  {
    id: 1,
    title: "Tell us about your family",
    description:
      "Share your parents' location, health conditions, and daily needs.",
  },
  {
    id: 2,
    title: "We find the right companion",
    description:
      "A trained, background-verified Nepali-speaking companion near your parents' home.",
  },
  {
    id: 3,
    title: "Stay close, wherever you are",
    description:
      "Get daily updates, vital readings, and instant alerts directly on your phone — wherever you are in the world.",
  },
  {
    id: 4,
    title: "We'll take care of the rest",
    description:
      "From appointments, pharmacy runs, emergency response — our local team is always one call away.",
  },
];

const WhatIsIncludedListLeft = [
  {
    id: 1,
    img: HouseHeart,
    title: "Home Companion Visits",
    description: "Trained local companions visit daily or weekly",
  },
  {
    id: 2,
    img: Smartphone,
    title: "Real-Time App Updates",
    description:
      "Vitals, mood, meals, and activity — all reported live to your dashboard.",
  },
];

const WhatIsIncludedListRight = [
  {
    id: 3,
    img: Siren,
    title: "Emergency Response",
    description:
      "24/7 local response team dispatched within minutes of any alert.",
  },
  {
    id: 4,
    img: MessageSquareHeart,
    title: "Nepali-First Communication",
    description:
      "All companions speak Nepali. App available in Nepali and English.",
  },
];

const Avatars = [
  {
    id: 1,
    name: "CN",
    color: "bg-green-700",
  },
  {
    id: 2,
    name: "LR",
    color: "bg-orange-700",
  },
  {
    id: 3,
    name: "ER",
    color: "bg-red-700",
  },
  {
    id: 4,
    name: "ER",
    color: "bg-blue-700",
  },
];

const Features = [
  {
    id: 1,
    img: "/heart.png",
    title: "Health Monitoring",
    description:
      "Track blood pressure, heart rate, oxygen, and temperature daily.",
  },
  {
    id: 2,
    img: "/pill.png",
    title: "Medication Management",
    description: "Medication reminders, dose tracking, and easy refills.",
  },
  {
    id: 3,
    img: "/steth.png",
    title: "Doctor Coordination",
    description:
      "We schedule, accompany, and report back from every hospital visit or check-up.",
  },
  {
    id: 4,
    img: "/video.png",
    title: "Family Video Updates",
    description:
      "Regular video call check-ins so you can see and hear your parents are well.",
  },
  {
    id: 5,
    img: "/lock.png",
    title: "Secure Health Vault",
    description:
      "All records, prescriptions, and test results stored securely and accessible anytime.",
  },
  {
    id: 6,
    img: "/globe.png",
    title: "NRN-Friendly Dashboard",
    description: "Available worldwide in English and Nepali, on any device.",
  },
];

const CarouselItems = [
  {
    id: 1,
    img: "/avatar2.jpg",
    name: "Sajan Thapa",
    location: "Sydney, Australia",
    review:
      "“Living so far away always worried me. Knowing someone is checking on mother gives me a peace of mind I can&apos;t put into words.”",
  },
  {
    id: 2,
    img: "/avatar1.jpg",
    name: "Reena Shrestha",
    location: "London, UK",
    review:
      "“My parents love their daily visits. The companion speaks Nepali, understands their needs, and makes them feel at home.”",
  },
  {
    id: 3,
    img: "/avatar2.jpg",
    name: "Bikash Gurung",
    location: "New York, USA",
    review:
      "“Managing my father&apos;s care from abroad was difficult. Now, I can follow his health updates and medication without constantly worrying.”",
  },
  {
    id: 4,
    img: "/avatar2.jpg",
    name: "Bikash Gurung",
    location: "New York, USA",
    review:
      "“Managing my father&apos;s care from abroad was difficult. Now, I can follow his health updates and medication without constantly worrying.”",
  },
];

const Faqs = [
  {
    id: 1,
    question: "How are care companions selected and trained?",
    answer:
      "Every companion goes through a careful selection process, including background verification, experience assessment, and training to ensure your family receives reliable and compassionate care.",
  },
  {
    id: 2,
    question: "Is my parents' health data private and secure?",
    answer:
      "Absolutely. We use encrypted systems to store and transmit health data, ensuring that only authorized family members and healthcare providers can access it.",
  },
  {
    id: 3,
    question: "What if my parents speak only Nepali or a local dialect?",
    answer:
      "All our care companions are fluent in Nepali, and we also provide support for local dialects to ensure clear communication and comfort for your parents.",
  },
  {
    id: 4,
    question: "What happens during a medical emergency?",
    answer:
      "In case of an emergency, our local response team is dispatched immediately. We also provide real-time alerts to family members abroad, ensuring quick action and support.",
  },
  {
    id: 5,
    question: "Which cities in Nepal are currently covered?",
    answer:
      "We currently operate in major cities across Nepal, including Kathmandu, Pokhara, and Lalitpur. Our network is expanding to cover more regions to ensure comprehensive care.",
  },
  {
    id: 6,
    question: "Can I cancel or pause my plan anytime?",
    answer:
      "Yes, we offer flexible plans that can be paused or canceled according to your needs. Please contact our support team for assistance with plan adjustments.",
  },
];

export default function HomePage() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [showGoUp, setShowGoUp] = useState(false);

  useEffect(() => {
    const updateGoUpVisibility = () => {
      setShowGoUp(window.scrollY > 300);
    };

    updateGoUpVisibility();
    window.addEventListener("scroll", updateGoUpVisibility, { passive: true });

    return () => window.removeEventListener("scroll", updateGoUpVisibility);
  }, []);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on("select", onSelect);
    onSelect();

    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <>
      {/* ============== NAVBAR AND HERO ================ */}
      <div
        className="relative bg-cover bg-left lg:bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero.png')" }}
      >
        <section className="max-w-[1700px] mx-auto pt-24 pb-6 px-4 md:px-8 lg:px-12">
          {/* =========== NAVBAR =========== */}
          <header className="fixed top-4 left-0 right-0 z-50 mx-auto max-w-[1700px] px-4 md:px-8 lg:px-12 flex items-center gap-2 sm:gap-4">
            <nav className="relative flex-1 bg-[#0C0A09B2]/70 backdrop-blur-xl text-white flex items-center justify-between border border-white/24 rounded-full py-2 xl:py-3 px-6 xl:px-8">
              {/* logo */}
              <Link href="/" className="flex items-center gap-2">
                <Image src={"/logo.png"} alt="Logo" width={36} height={36} />
                <span className="text-xl font-bold">
                  Pariwaar<span className="text-yellow-500">+</span>
                </span>
              </Link>

              {/* center nav */}
              <div className="hidden lg:flex items-center gap-8">
                {[
                  { href: "#how-it-work", label: "How It Works" },
                  { href: "#features", label: "What Families Track" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="relative after:absolute after:left-0 after:-bottom-1 after:w-full after:h-px after:bg-[#FBBF24] after:opacity-0 hover:after:opacity-100 after:transition-opacity after:duration-300"
                  >
                    {item.label}
                  </Link>
                ))}

                <Separator orientation="vertical" className="h-5" />

                {[
                  { href: "#stories", label: "Stories" },
                  { href: "#faqs", label: "FAQS" },
                  { href: "#support", label: "Support" },
                  { href: "#teams", label: "For Teams" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="relative after:absolute after:left-0 after:-bottom-1 after:w-full after:h-px after:bg-[#FBBF24] after:opacity-0 hover:after:opacity-100 after:transition-opacity after:duration-300"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              {/* right nav */}
              <div className="hidden lg:flex items-center gap-4">
                <Link
                  href={"/login"}
                  className="font-semibold relative after:absolute after:left-0 after:-bottom-1 after:w-full after:h-px after:bg-[#FBBF24] after:opacity-0 hover:after:opacity-100 after:transition-opacity after:duration-300"
                >
                  Login
                </Link>
                <Button className="cursor-pointer bg-orange-600 hover:bg-orange-500 text-white text-base py-6! px-8! rounded-full font-semibold">
                  Get Started
                </Button>
              </div>

              {/* mobile menu icon */}
              <MobileNavbar />
            </nav>

            {/* bookmark */}
            {/* <div className="bg-[#0C0A09B2]/70 backdrop-blur-xl text-white flex items-center justify-center border border-white/24 rounded-full p-4">
              <Bookmark />
            </div> */}
          </header>

          {/* =========== HERO =========== */}
          <section className="min-h-[calc(100vh-8rem)] flex flex-col justify-center py-12">
            <ScrollReveal>
              <div className="space-y-5 flex flex-col justify-center items-center lg:justify-start lg:items-start text-center lg:text-start mx-auto lg:mx-0 w-full lg:max-w-[50%]">
                <h1 className="font-poppins text-white font-medium text-5xl md:text-6xl 2xl:text-7xl">
                  Your parents deserve{" "}
                  <span className="text-[#FBBF24] italic">warmth</span>,<br />{" "}
                  even when you are <br /> far away.
                </h1>

                <div className="flex items-center gap-4">
                  <span className="w-1 h-10 rounded-full bg-[#FBBF24]" />

                  <p className="font-inter text-[#FBBF24] text-xl md:text-2xl font-medium tracking-wide">
                    टाढा हुनुहुन्छ, तर माया र हेरचाह सधैं नजिक छ।
                  </p>
                </div>

                <p className="text-lg text-[#E7E5E4F2]/95 font-inter xl:max-w-lg 2xl:max-w-2xl">
                  Pariwaar+ connects families abroad with dedicated care
                  companions, vitals monitoring, and real-time updates - so{" "}
                  <span className="text-[#FBBF24]">आमाबुबा</span> are never
                  truly alone.
                </p>

                {/* buttons */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 w-full lg:w-auto mt-8">
                  <Link href="/login" className="w-full md:w-auto">
                    <Button
                      size="lg"
                      className="w-full text-base bg-[#1C1917] hover:bg-[#3D1A04] backdrop-blur-sm font-semibold text-white flex items-center justify-center gap-2 rounded-full py-6! px-8 border border-white/20 cursor-pointer"
                    >
                      Get Started Free
                      <ArrowRight className="text-[#FBBF24]" size={20} />
                    </Button>
                  </Link>

                  <Link href="#how-it-work" className="w-full md:w-auto">
                    <Button
                      size="lg"
                      className="w-full text-base bg-white/10 hover:bg-white/20 text-white rounded-full font-semibold py-6! px-8 border border-white/30 backdrop-blur-xl cursor-pointer"
                    >
                      See How It Works
                    </Button>
                  </Link>
                </div>
              </div>

              <Separator className="w-full 2xl:w-[50%]! mt-8 mb-4 bg-white/20" />

              <div className="flex flex-col lg:flex-row justify-center lg:justify-start items-center gap-4">
                {/* avatar group */}
                <AvatarGroup className="*:data-[slot=avatar]:ring-0!">
                  {Avatars.map((avatar) => (
                    <Avatar key={avatar.id} className="after:border-black">
                      <AvatarFallback className={`${avatar.color} text-white`}>
                        {avatar.name}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                </AvatarGroup>

                <p className="text-[#E7E5E4E5]/95 font-inter text-center">
                  <span className="text-white font-semibold">
                    2,400+ diaspora families
                  </span>{" "}
                  trust Athelon Pariwaar across Australia, UK, USA, Qatar &
                  beyond
                </p>
              </div>
            </ScrollReveal>
          </section>
        </section>
      </div>

      {/* =========== MARQUEE =========== */}
      <section>
        <div className="overflow-hidden px-6 py-3">
          <div className="marquee-track">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-6">
                {[
                  "Daily Companion Visits",
                  "Medication Reminders",
                  "Doctor Coordination",
                  "24/7 Emergency Response",
                  "Video Call Updates",
                  "Health Vault",
                  "Nepali Language Support",
                  "Real-time Alerts",
                ].map((item, j) => (
                  <div
                    className="flex items-center gap-1.5 text-black text-sm"
                    key={j}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A63B1C]"></span>
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========== CALL NOW =========== */}
      <section className="bg-[#2B1A12] scroll-mt-20">
        <ContainerWrapper className="md:py-0! md:pt-14! flex flex-col items-center  lg:flex-row  gap-12 justify-center">
          <Image
            src="/phone.png"
            alt="Phone"
            width={399}
            height={467}
            unoptimized
            className="w-72 lg:w-99.75 lg:h-116.75 h-auto"
          />
          <ScrollReveal>
            <div className="mb-12 max-w-3xl text-white md:text-center lg:text-start">
              <h2 className="text-4xl md:text-5xl 2xl:text-6xl font-poppins font-semibold text-[#FDE7D3]">
                Give us a call, and we will handle everything.
              </h2>

              <div className="flex items-center md:justify-center lg:justify-start gap-2 my-2">
                <div className="h-2 w-2 rounded-full bg-[#A45106]"></div>
                <p className="text-[#A45106] text-sm md:text-lg">
                  OUR CARE LINE IS OPEN 24/7
                </p>
              </div>

              <h1 className="text-5xl md:text-6xl 2xl:text-7xl font-poppins font-semibold text-[#FDE7D3]">
                98XXXXXXXX
              </h1>

              <p className="my-4 md:text-lg">
                One number for doctors, medicines, emergencies and daily visits
                — guaranteeing the health and longevity of your family.
              </p>

              <div className="flex md:justify-center lg:justify-start items-center gap-3">
                <button className="cursor-pointer bg-[#1F0D04] hover:bg-[#3D1A04] text-white font-semibold py-3 px-8 rounded-full mt-4">
                  Call Now
                </button>

                <button className="cursor-pointer bg-[#FCEDDC] hover:bg-[#F0DFCB] text-black font-semibold py-3 px-8 rounded-full mt-4">
                  How we help
                </button>
              </div>
            </div>
          </ScrollReveal>
        </ContainerWrapper>
      </section>

      {/* =========== HOW IT WORKS =========== */}
      <section id="how-it-work" className="scroll-mt-20">
        <ContainerWrapper className="space-y-12">
          <div className="text-center space-y-4">
            <h4 className="flex items-center max-w-72 mx-auto gap-3 text-[#E07A38] text-sm font-medium">
              <span className="flex-1 h-px bg-[#E07A38]" />
              HOW IT WORKS
              <span className="flex-1 h-px bg-[#E07A38]" />
            </h4>

            <h1 className="mx-auto mt-4 mb-6 text-center text-[#2B1203] text-4xl md:text-5xl xl:text-6xl font-poppins font-semibold max-w-4xl">
              A little <span className="text-[#E07B22]">care</span> goes a long
              way.
            </h1>

            <p className="mx-auto max-w-2xl text-center">
              From Kathmandu to your city abroad — Pariwaar+ bridges the
              distance with trust, technology, and a human touch.
            </p>
          </div>

          {/* how it works steps */}
          <ScrollStagger
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-6 relative
    before:absolute before:top-0 before:bottom-0 before:left-1/2
    before:-translate-x-1/2 before:border-l-2 before:border-dashed before:border-[#E07B22]
    lg:before:top-1/2 lg:before:bottom-auto lg:before:left-[12.5%]
    lg:before:right-[12.5%] lg:before:translate-x-0
    lg:before:border-l-0 lg:before:border-t-2"
          >
            {HowItWorksList.map((item) => (
              <ScrollItem key={item.id}>
                <div className="p-6 h-full rounded-lg relative bg-white shadow shadow-[#3D1A04]/6 border border-[#F0DFCB] z-10 text-center hover:shadow-lg hover:shadow-[#cd580e]/20 transition-all duration-300">
                  <div className="absolute top-0 left-1/2 h-5 w-5 bg-[#E07B22] flex items-center justify-center rounded-full p-6 -translate-x-1/2 -translate-y-1/2 font-bold text-white z-10">
                    <span>{item.id}</span>
                  </div>

                  <h2 className="font-medium font-poppins mt-4 mb-2 text-[#2B1203]">
                    {item.title}
                  </h2>
                  <p className="text-sm">{item.description}</p>
                </div>
              </ScrollItem>
            ))}
          </ScrollStagger>

          {/* how it works - what's included*/}
          <div className="border border-[#F0DFCB] shadow shadow-[#3D1A04]/6 rounded-lg  p-6 md:p-8 space-y-6">
            <ScrollReveal>
              <h1 className="font-poppins text-center font-semibold text-lg lg:text-3xl text-[#2B1203]">
                What is included in every plan
              </h1>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-4 items-center">
              {/* Left side */}
              <ScrollStagger className="flex flex-col gap-4">
                {WhatIsIncludedListLeft.map((item) => (
                  <ScrollItem key={item.id}>
                    <div className="rounded-lg flex flex-col md:flex-row gap-0 shadow-[#3D1A04]/10 border border-[#F0DFCB] overflow-hidden">
                      <div className="py-2 md:mx-4 md:w-14 md:min-w-14 shrink-0 px-3  flex items-center justify-center">
                        <item.img size={32} className="text-[#E07B22]" />
                      </div>

                      {/* Separator */}
                      <Separator
                        orientation="vertical"
                        className="hidden md:block bg-[#E07B2238]/90 my-2"
                      />
                      <Separator className="md:hidden bg-[#E07B2238]/90" />

                      {/* Content */}
                      <div className="p-3 flex-1 text-center md:text-start py-6 md:p-3">
                        <h2 className="md:text-lg font-semibold text-[#2B1203]">
                          {item.title}
                        </h2>
                        <p className="text-[#3D1A04D9]/85 text-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </ScrollItem>
                ))}
              </ScrollStagger>

              {/* Center image */}
              <div className="flex justify-center items-center">
                <Image
                  src="/includedcenterimage.avif"
                  alt="Included Image"
                  width={220}
                  height={200}
                  className="w-full min-w-60 h-auto object-contain rounded-lg border border-[#E07B22]"
                />
              </div>

              {/* Right side */}
              <ScrollStagger className="flex flex-col gap-4">
                {WhatIsIncludedListRight.map((item) => (
                  <ScrollItem key={item.id}>
                    <div className="rounded-lg flex flex-col md:flex-row gap-0 shadow-[#3D1A04]/10 border border-[#F0DFCB] overflow-hidden">
                      <div className="py-2 md:mx-4 md:w-14 md:min-w-14 shrink-0 px-3  flex items-center justify-center">
                        <item.img size={32} className="text-[#E07B22]" />
                      </div>

                      {/* Separator */}
                      <Separator
                        orientation="vertical"
                        className="hidden md:block bg-[#E07B2238]/90 my-2"
                      />
                      <Separator className="md:hidden bg-[#E07B2238]/90" />

                      {/* Content */}
                      <div className="p-3 flex-1 text-center md:text-start py-6 md:p-3">
                        <h2 className="md:text-lg font-semibold text-[#2B1203]">
                          {item.title}
                        </h2>
                        <p className="text-[#3D1A04D9]/85 text-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </ScrollItem>
                ))}
              </ScrollStagger>
            </div>
          </div>
        </ContainerWrapper>
      </section>

      {/* =========== FEATURES =========== */}
      <section id="features" className="scroll-mt-20">
        <ContainerWrapper className="py-20! ">
          <div className="flex flex-col lg:flex-row md:items-center lg:items-start gap-6">
            {/* left side */}
            <div>
              <Image
                src="/featurehero.png"
                alt="featureimage"
                width={500}
                height={400}
              />
            </div>
            {/* right side */}
            <div>
              <h4 className="text-xs md:text-sm text-[#D9692B]">FEATURES</h4>

              <h2 className="text-4xl 2xl:text-5xl font-poppins font-semibold max-w-4xl mb-3 mt-2">
                Everything your parents need,{" "}
                <span className="text-[#D9692B] italic">coordinated</span> for
                you
              </h2>
              <p className="text-[#6B5548] max-w-2xl">
                Pariwaar+ is built around the real challenges NRN families face
                — language, distance, trust, and urgency.
              </p>

              <ScrollStagger className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                {Features.map((feature) => (
                  <ScrollItem key={feature.id}>
                    <div className="space-y-3 border-t border-[#F0DFCB] hover:border-[#F5AD5C] hover:bg-[#F0DFCB]/20 px-6 py-4 shadow-[0_10px_28px_0_#8C451A14] transition-all duration-500 group flex flex-col lg:flex-row lg:gap-4">
                      <div className="w-fit p-3 mb-6 rounded-full  group-hover:bg-[#FACC94] border border-[#F6D3B6] group-hover:border-[#F5AD5C] transition-all duration-500 ">
                        <Image
                          src={feature.img}
                          alt={feature.title}
                          height={24}
                          width={24}
                        />
                      </div>

                      <div className="transition-transform duration-500 ">
                        <h3 className="font-semibold">{feature.title}</h3>
                        <p className="text-sm text-[#6B5548]">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </ScrollItem>
                ))}
              </ScrollStagger>
            </div>
          </div>

          {/* schedule a free consultation section */}
          <div className="border border-[#EAE0D5] bg-[#9A4100] p-6 rounded-lg flex flex-col gap-6 md:gap-4 md:flex-row items-center justify-between mt-12 text-white">
            <div className="flex flex-col md:flex-row text-center md:text-start items-center gap-4 md:gap-2">
              <Image
                src="/featurecheck.png"
                alt="fcheck"
                width={32}
                height={32}
              />
              <p>
                Vetted nurses, trusted hospital liaisons, and bilingual care
                partners on ground across Nepal.
              </p>
            </div>

            <Link
              href={"#"}
              className=" flex items-center font-semibold underline"
            >
              Schedule a Free Consultation <ArrowRight size={16} />
            </Link>
          </div>
        </ContainerWrapper>
      </section>

      <Separator className="bg-black! max-w-[1700px] mx-auto" />

      {/* =========== TESTIMONIALS =========== */}
      <section id="stories" className="scroll-mt-20">
        <ContainerWrapper className="space-y-10 py-20!">
          <div className="text-center space-y-4">
            <h4 className="flex items-center max-w-72 mx-auto gap-3 text-[#E07A38] text-sm font-medium">
              <span className="flex-1 h-px bg-[#E07A38]" />
              FAMILY STORIES
              <span className="flex-1 h-px bg-[#E07A38]" />
            </h4>
            <h2 className="text-4xl md:text-5xl 2xl:text-6xl font-medium font-poppins text-[#1C3128]">
              Miles apart. Closer than ever.
            </h2>
            <p className="text-[#57534E] md:text-lg max-w-lg mx-auto">
              Hear how Pariwaar+ brings comfort, care, and peace of mind to
              families across the world.
            </p>
          </div>

          <ScrollStagger>
            <Carousel
              setApi={setApi}
              opts={{
                loop: true,
                align: "start",
              }}
              plugins={[
                Autoplay({
                  delay: 5000,
                  stopOnInteraction: false,
                  stopOnMouseEnter: false,
                }),
              ]}
            >
              <CarouselContent>
                {CarouselItems.map((item) => (
                  <CarouselItem
                    key={item.id}
                    className="md:basis-1/2 lg:basis-1/3 lg:p-5"
                  >
                    <ScrollItem className="h-full">
                      <div className="h-full bg-white/90 shadow-lg shadow-[#C69672]/12 p-7 rounded-4xl flex flex-col justify-between gap-6 border border-[#F3E7DC] hover:-translate-y-1.5   hover:shadow-lg hover:shadow-[#C69672]/30 transition-all duration-300">
                        <div className="space-y-6">
                          <div className="flex items-center gap-1 text-[#E07A38]">
                            {Array.from({ length: 5 }).map((_, index) => (
                              <Star key={index} size={18} fill="currentColor" />
                            ))}
                          </div>

                          <p>{item.review}</p>
                        </div>

                        <div className="flex items-center gap-4">
                          <Avatar size="lg">
                            <AvatarImage src={item.img} alt={item.name} />
                          </Avatar>

                          <div className="leading-5">
                            <h2 className="font-semibold">{item.name}</h2>
                            <p className="text-sm text-[#8C827A]">
                              {item.location}
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollItem>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {/* Circular navigation dots */}
              <div className="flex justify-center gap-1 mt-4">
                {Array.from({
                  length: Math.min(3, Math.ceil(CarouselItems.length / 3)),
                }).map((_, index) => {
                  const isActive = Math.floor(current / 3) === index;

                  return (
                    <div
                      key={index}
                      className={`cursor-pointer rounded-full w-5 h-5 flex items-center justify-center ${
                        isActive ? "border border-[#F6D3B6] bg-white" : ""
                      }`}
                    >
                      <button
                        onClick={() => api?.scrollTo(index * 3)}
                        className={`cursor-pointer w-3 h-3 rounded-full transition-all ${
                          isActive ? "bg-[#E07A38]" : "bg-[#E7D8CB]"
                        }`}
                        aria-label={`Go to page ${index + 1}`}
                      />
                    </div>
                  );
                })}
              </div>
            </Carousel>
          </ScrollStagger>
        </ContainerWrapper>
        <Separator className="bg-black! max-w-[1700px] mx-auto" />
      </section>

      {/* =========== FAQs =========== */}
      <section id="faqs" className="scroll-mt-20">
        <ContainerWrapper className="flex flex-col space-y-20 lg:flex-row items-center justify-between">
          {/* left side */}
          <div className="w-full lg:w-[50%] space-y-4">
            <div className="flex items-center gap-2">
              <h4 className="text-xs md:text-sm text-[#D4733A] font-medium">
                FAQs
              </h4>
              <div className="w-12 h-px bg-[#E07B22]"></div>
            </div>

            <h2 className="text-4xl md:text-5xl 2xl:text-6xl font-poppins font-medium lg:max-w-xl text-[#153A2F]">
              Questions we hear most
            </h2>

            <p className="text-[#475450]">
              Have more questions? Our Nepal-based team is always happy to help.
            </p>

            <div className="bg-[#E1EDE5] border border-[#CDE1D3] w-fit py-2 px-4 rounded-2xl">
              <p className="text-sm flex items-center gap-1">
                support@pariwaarplus.com.np <ArrowRight size={14} />
              </p>
            </div>

            <Image
              src="/faqhome.png"
              alt="faqhome"
              width={308}
              height={141}
              className="mt-9"
              style={{ width: "auto", height: "auto" }}
            />
          </div>

          {/* right side */}
          <ScrollReveal className="w-full lg:w-[50%] ">
            <div className="border border-[#EACFB8] p-6 rounded-2xl shadow-[0_4px_24px_0_#D4733A0F]">
              <Accordion type="single" collapsible>
                {Faqs.map((faq) => (
                  <AccordionItem
                    key={faq.id}
                    value={`item-${faq.id}`}
                    className="
    border-0 border-b border-[#EACFB8]
    py-2
    data-[state=open]:border
    data-[state=open]:rounded-2xl
    data-[state=open]:bg-[#FCF8F5]
    data-[state=open]:border-[#E9CCA499]/60
    data-[state=open]:shadow-[0_4px_16px_0_#D4733A1A]
    [&:has(+[data-state=open])]:border-b-0
  "
                  >
                    <AccordionTrigger
                      className="
    md:text-lg font-medium text-[#153A2F] font-poppins
    hover:no-underline cursor-pointer
    data-[state=open]:px-5
    data-[state=open]:pt-5
    data-[state=open]:pb-2
    **:data-[slot=accordion-trigger-icon]:ml-auto
    **:data-[slot=accordion-trigger-icon]:rounded-full
    **:data-[slot=accordion-trigger-icon]:size-8
    md:**:data-[slot=accordion-trigger-icon]:size-9
    **:data-[slot=accordion-trigger-icon]:p-2
    **:data-[slot=accordion-trigger-icon]:bg-[#F8ECE1]
    **:data-[slot=accordion-trigger-icon]:text-[#D4733A]
    **:data-[slot=accordion-trigger-icon]:group-aria-expanded/accordion-trigger:bg-[#D4733A]
    **:data-[slot=accordion-trigger-icon]:group-aria-expanded/accordion-trigger:text-white
    hover:text-[#9A4100]
    data-[state=open]:text-[#9A4100]
  "
                    >
                      {faq.question}
                    </AccordionTrigger>

                    <AccordionContent className="text-[#475450] px-5 pb-5">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

              <p className="flex items-center gap-1 pt-8 pb-4">
                Didn&apos;t find answer?{" "}
                <Link
                  href="#"
                  className="flex items-center gap-2 text-[#D4733A]"
                >
                  Talk to our team <ArrowRight size={14} />
                </Link>
              </p>
            </div>
          </ScrollReveal>
        </ContainerWrapper>
      </section>

      {/* =========== CALL TO ACTION =========== */}
      <section className="bg-[#271912] py-12 relative">
        <Image
          src="/footerlove.png"
          alt="footer love"
          width={250}
          height={250}
          style={{ width: "auto", height: "auto" }}
          className="absolute top-0 left-0"
        />
        <Image
          src="/footerhome.png"
          alt="footer home"
          width={350}
          height={350}
          style={{ width: "auto", height: "auto" }}
          className="absolute  top-0 right-0"
        />
        <ContainerWrapper className="text-center space-y-5">
          <h2 className="text-[#FAF5EF] text-4xl md:text-5xl 2xl:text-6xl md:max-w-2xl md:mx-auto lg:max-w-full font-medium font-poppins">
            Start caring from wherever you are.
          </h2>
          <p className="text-[#D2C5BC] text-base lg:text-lg">
            Join thousands of NRN families who rest easier every night, knowing
            आमाबुवा are looked after.
          </p>

          <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:gap-4 w-full md:w-auto items-center justify-center">
            <button className="w-full md:w-auto cursor-pointer bg-[#FBF7F2] hover:bg-[#E5D9C9] transition duration-300 shadow-[2px_1px_2px_0_#0000000D] py-2 px-6 rounded-4xl">
              Create Your Account
            </button>
            <button className="w-full md:w-auto border border-[#FAF5EF] text-[#FAF5EF] hover:bg-[#E5D9C9] hover:text-[#271912] transition duration-300 cursor-pointer py-2 px-6 rounded-4xl ">
              Learn More First
            </button>
          </div>
        </ContainerWrapper>
      </section>

      {/* =========== FOOTER =========== */}
      <footer className="bg-[#1C100A]">
        <ContainerWrapper className="md:py-12!">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-12">
            <div className="space-y-4 col-span-2">
              <h3 className="font-poppins text-[#FAF4EE] text-2xl font-semibold flex items-center">
                Pariwarr <Plus className="text-[#DE7552]" size={20} />
              </h3>
              <p className="text-[#A8988E]">
                Nepal&apos;s trusted health monitoring and care coordination
                platform for parents of Non-Resident Nepalis worldwide.
              </p>
              <div className="flex items-center gap-2">
                {SocialFooter.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="bg-[#2B1B13] hover:bg-[#3A2A22] transition duration-150 p-3 rounded-xl"
                  >
                    <Image
                      src={item.img}
                      alt={item.title}
                      width={16}
                      height={16}
                    />
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-medium mb-2 text-[#EFE4DC]">
                PRODUCT
              </h4>

              <div className="flex flex-col gap-1">
                {ProductFooter.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="text-[#A8988E] hover:text-white transition duration-150"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-medium mb-2 text-[#EFE4DC]">
                COMPANY
              </h4>

              <div className="flex flex-col gap-1">
                {CompanyFooter.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="text-[#A8988E] hover:text-white transition duration-150"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-medium mb-2 text-[#EFE4DC]">
                SUPPORT
              </h4>

              <div className="flex flex-col gap-1">
                {SupportFooter.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="text-[#A8988E] hover:text-white transition duration-150"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Separator className="my-10 bg-[#2B1B13]" />

          <p className="text-[#7F6F66]">
            &copy; 2026 Pariwaar+. All rights reserved.
          </p>
        </ContainerWrapper>
      </footer>

      {/* Go to top button */}
      {showGoUp && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Go to top"
          title="Go to top"
          className="cursor-pointer fixed bottom-6 left-1/2 z-50 flex size-12 -translate-x-1/2 items-center justify-center rounded-full bg-[#D9692B] text-white shadow-lg transition-colors hover:bg-[#B84F1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9692B]"
        >
          <ArrowUp size={20} aria-hidden="true" />
        </button>
      )}
    </>
  );
}

const ProductFooter = [
  {
    id: 1,
    title: "Features",
    href: "#",
  },
  {
    id: 2,
    title: "How it Works",
    href: "#",
  },
  {
    id: 3,
    title: "Family Stories",
    href: "#",
  },
  {
    id: 4,
    title: "Mobile App",
    href: "#",
  },
];

const CompanyFooter = [
  {
    id: 1,
    title: "About Us",
    href: "#",
  },
  {
    id: 2,
    title: "Our Companions",
    href: "#",
  },
  {
    id: 3,
    title: "Careers",
    href: "#",
  },
  {
    id: 4,
    title: "Press",
    href: "#",
  },
];

const SupportFooter = [
  {
    id: 1,
    title: "Help Centre",
    href: "#",
  },
  {
    id: 2,
    title: "FAQ",
    href: "#",
  },
  {
    id: 3,
    title: "Contact Us",
    href: "#",
  },
  {
    id: 4,
    title: "Privacy Policy",
    href: "#",
  },
];

const SocialFooter = [
  {
    id: 1,
    title: "Facebook",
    img: "/fb.png",
    href: "#",
  },
  {
    id: 2,
    title: "Twitter",
    img: "/x.png",
    href: "#",
  },
  {
    id: 3,
    title: "Instagram",
    img: "/insta.png",
    href: "#",
  },
  {
    id: 4,
    title: "YouTube",
    img: "/yt.png",
    href: "#",
  },
];
