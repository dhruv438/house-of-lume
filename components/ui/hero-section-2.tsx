'use client';

import React from 'react';
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps, Variants } from 'framer-motion';

// Icon component for contact details
const InfoIcon = ({ type }: { type: 'website' | 'phone' | 'address' }) => {
  const icons = {
    website: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-(--gold-dark)">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" x2="22" y1="12" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
      </svg>
    ),
    phone: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-(--gold-dark)">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
      </svg>
    ),
    address: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-(--gold-dark)">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
        <circle cx="12" cy="10" r="3"></circle>
      </svg>
    ),
  };
  return <div className="mr-2 shrink-0">{icons[type]}</div>;
};


// Prop types for the HeroSection component
interface HeroSectionProps extends Omit<HTMLMotionProps<"section">, 'title'> {
  logo?: {
    url: string;
    alt: string;
    text?: string;
  };
  slogan?: string;
  title: React.ReactNode;
  subtitle: string;
  callToAction: {
    text: string;
    href: string;
  };
  backgroundImage: string;
  contactInfo: {
    website: string;
    phone: string;
    address: string;
  };
}

const HeroSection = React.forwardRef<HTMLElement, HeroSectionProps>(
  ({ className, logo, slogan, title, subtitle, callToAction, backgroundImage, contactInfo, ...props }, ref) => {

    // Animation variants for the container to orchestrate children animations
    const containerVariants: Variants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.15,
          delayChildren: 0.2,
        },
      },
    };

    // Animation variants for individual text/UI elements
    const itemVariants: Variants = {
      hidden: { y: 20, opacity: 0 },
      visible: {
        y: 0,
        opacity: 1,
        transition: {
          duration: 0.5,
          ease: "easeOut",
        },
      },
    };

    return (
      <motion.section
        ref={ref}
        className={cn(
          "relative flex w-full items-center overflow-hidden min-h-screen pt-20 hero-bg",
          className
        )}
        style={{ color: 'var(--cream)' }}
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        {...props}
      >
        <style>{`
          .hero-bg {
            background: radial-gradient(ellipse at 70% 50%, rgba(255,255,255,0.15) 0%, transparent 60%),
                        radial-gradient(ellipse at 30% 80%, rgba(201,168,76,0.2) 0%, transparent 50%),
                        linear-gradient(135deg, #c4a07b 0%, #ab845b 40%, #916c45 100%);
          }
          .hero-title {
            color: #4e2c0e !important;
          }
          .mobile-cta {
            background: transparent;
            color: #4e2c0e;
            font-size: 16px;
            font-weight: 700;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            padding: 0;
            border: none;
            margin-top: 32px;
            display: inline-block;
          }
          @media (min-width: 768px) {
            .mobile-cta {
              background-color: var(--gold);
              color: var(--cream-highest);
              padding: 16px 40px;
              font-size: 13px;
              border-radius: 2px;
            }
            .mobile-cta:hover {
              background-color: var(--gold-dark);
            }
          }
          .mobile-footer {
            margin-top: 40px;
            color: #4e2c0e;
          }
          .mobile-footer svg {
            color: #4e2c0e;
          }
          @media (min-width: 768px) {
            .mobile-footer {
              margin-top: 48px;
              color: rgba(255,248,243,0.7);
            }
            .mobile-footer svg {
              color: var(--gold-dark);
            }
          }
        `}</style>
        {/* Right Side: Image Animation (Absolute) */}
        <motion.div
          className="absolute right-0 w-full z-[1] bottom-0 h-[35vh] md:bottom-auto md:top-0 md:h-[100vh] md:w-1/2 lg:w-2/5"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)'
          }}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />

        {/* Content Container aligned with Navbar */}
        <div className="container-wide relative z-10 w-full h-full">
          <div
            className="flex w-full flex-col md:justify-between md:w-[55%] lg:w-3/5 py-12 md:py-24 pb-[40vh] md:pb-24"
            style={{ minHeight: 'calc(100vh - 80px)', paddingTop: '40px' }}
          >
            {/* Top Section: Logo & Main Content */}
            <div>
              <motion.header className="mb-12" style={{ marginBottom: '40px' }} variants={itemVariants}>
                {logo && (
                  <div className="flex items-center gap-8">
                    {logo.url && <img src={logo.url} alt={logo.alt} className="h-16 w-16 object-cover rounded-sm" />}
                    <div className="flex flex-col justify-center">
                      {logo.text && <h2 className="text-3xl font-bold leading-none" style={{ color: 'var(--gold-light)' }}>{logo.text}</h2>}
                      {slogan && <p className="text-xs tracking-widest uppercase mt-2" style={{ color: 'rgba(255, 248, 243, 0.7)' }}>{slogan}</p>}
                    </div>
                  </div>
                )}
              </motion.header>

              <motion.main variants={containerVariants}>
                <motion.h1 className="text-3xl! font-bold leading-tight md:text-6xl! hero-title" variants={itemVariants}>
                  {title}
                </motion.h1>
                <motion.div className="my-6 h-1 w-20 bg-(--gold)" variants={itemVariants}></motion.div>
                <motion.p className="mb-8 max-w-md text-base hidden md:block" style={{ color: 'rgba(255,248,243,0.8)' }} variants={itemVariants}>
                  {subtitle}
                </motion.p>
                <motion.a href={callToAction.href} className="mobile-cta inline-block mt-8 md:mt-12 transition-colors duration-300" variants={itemVariants}>
                  {callToAction.text}
                </motion.a>
              </motion.main>
            </div>

            {/* Bottom Section: Footer Info */}
            <motion.footer className="w-full mobile-footer" variants={itemVariants}>
              <div className="flex flex-col md:flex-row gap-4 md:gap-10 text-xs">
                <div className="flex items-center whitespace-nowrap">
                  <InfoIcon type="website" />
                  <span>{contactInfo.website}</span>
                </div>
                <div className="flex items-center whitespace-nowrap">
                  <InfoIcon type="phone" />
                  <span>{contactInfo.phone}</span>
                </div>
                <div className="flex items-center whitespace-nowrap">
                  <InfoIcon type="address" />
                  <span>{contactInfo.address}</span>
                </div>
              </div>
            </motion.footer>
          </div>
        </div>
      </motion.section>
    );
  }
);

HeroSection.displayName = "HeroSection";

export { HeroSection };
