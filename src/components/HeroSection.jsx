import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import HeroEnrollButton from "./HeroEnrollButton";
import HeroBannerCarousel from "./HeroBannerCarousel";
import GoogleRating from "@/components/seo/GoogleRating";
import { coursesIndexPath } from "@/lib/seo/locationPaths";
import "./HeroSection.css";

const trustAvatars = [
  "/mncs/avatar1.webp",
  "/mncs/avatar2.webp",
  "/mncs/avatar3.webp",
];

const HeroSection = ({
  titlePrefix = "IT Training in ",
  titleAccent = "Chennai",
  subtitle = "Practical IT courses, live projects, Career Lab support and placement assistance for freshers and working professionals in Chennai at Jobzenter.",
  location = "chennai",
}) => {
  return (
    <section className="hero-home">
      <div className="hero-home-inner">
        <h1 className="hero-home-title">
          {titlePrefix}
          <span className="hero-home-accent">{titleAccent}</span>
        </h1>

        {(Array.isArray(subtitle) ? subtitle : [subtitle]).map((text) => (
          <p key={text} className="hero-home-subtitle">
            {text}
          </p>
        ))}

        <div className="hero-home-trust">
          <div className="hero-home-avatars" aria-hidden="true">
            {trustAvatars.map((src) => (
              <span key={src} className="hero-home-avatar">
                <Image src={src} alt="" width={28} height={28} />
              </span>
            ))}
          </div>
          <span className="hero-home-trust-text">
            <GoogleRating showLink className="" />
          </span>
          <span className="hero-home-trust-check" aria-hidden="true">
            <Check size={14} strokeWidth={3} />
          </span>
        </div>

        <div className="hero-home-actions">
          <HeroEnrollButton className="hero-btn-yellow" />
          <Link href={coursesIndexPath(location)} className="btn hero-btn-yellow-outline">
            Explore Courses <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>

        <HeroBannerCarousel location={location} />
      </div>
    </section>
  );
};

export default HeroSection;
