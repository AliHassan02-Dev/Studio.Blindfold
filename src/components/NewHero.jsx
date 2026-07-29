'use client';

import React from 'react';
import { Mail } from 'lucide-react';
import { motion, useReducedMotion } from "framer-motion";
import { useLayout } from '../context/LayoutContext';
import "./NewHero.css"

const HeroIcon = "/assets/real/HeroIco .png";
const heroLogo = "/assets/real/logo.svg";
const contactEmail = "blindfold.studioz@gmail.com";
const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${contactEmail}&su=${encodeURIComponent("Project Inquiry")}`;

const NewHero = (props) => {
    const context = useLayout();
    const setLoaded = props.setLoaded ?? context.setLoaded;
    const prefersReducedMotion = useReducedMotion();
    const [logoHover, setLogoHover] = React.useState(false);
    const [logoTilt, setLogoTilt] = React.useState({
        rotateX: "0deg",
        rotateY: "0deg",
    });

    React.useEffect(() => {
        if (setLoaded) {
            setLoaded(true);
        }
    }, [setLoaded]);

    const iconIntro = prefersReducedMotion
        ? {
            initial: { opacity: 1 },
            animate: { opacity: 1 },
        }
        : {
            initial: {
                opacity: 0,
                y: -48,
                scale: 0.78,
                rotate: -12,
                filter: "blur(16px)",
            },
            animate: {
                opacity: 1,
                y: 0,
                scale: 1,
                rotate: 0,
                filter: "blur(0px)",
            },
        };

    const logoIntro = prefersReducedMotion
        ? {
            initial: { opacity: 1 },
            animate: { opacity: 1 },
        }
        : {
            initial: {
                opacity: 0,
                y: 42,
                scale: 0.94,
                clipPath: "inset(0 50% 0 50%)",
                filter: "blur(16px)",
            },
            animate: {
                opacity: 1,
                y: 0,
                scale: 1,
                clipPath: "inset(-14% -6% -14% -6%)",
                filter: "blur(0px)",
            },
        };

    const handleHeroMove = React.useCallback((event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        const rotateY = (x - 0.5) * 42;
        const rotateX = (0.5 - y) * 40;

        setLogoTilt({
            rotateX: `${rotateX}deg`,
            rotateY: `${rotateY}deg`,
        });
    }, []);

    return (
        <div
            className="heroSection"
            onMouseEnter={() => setLogoHover(true)}
            onMouseMove={handleHeroMove}
            onMouseLeave={() => {
                setLogoHover(false);
                setLogoTilt({
                    rotateX: "0deg",
                    rotateY: "0deg",
                });
            }}
        >
            <div className="heroWrapper">
                <motion.img
                    id='heroIcon'
                    src={HeroIcon}
                    alt="Studio Blindfold hero icon — creative branding and design agency"
                    className="heroIconMotion"
                    initial={iconIntro.initial}
                    animate={iconIntro.animate}
                    transition={
                        prefersReducedMotion
                            ? { duration: 0 }
                            : {
                                duration: 1.05,
                                delay: 0.08,
                                ease: [0.22, 1, 0.36, 1],
                            }
                    }
                />
                <motion.div
                    className="heroLogoReveal"
                    initial={logoIntro.initial}
                    animate={logoIntro.animate}
                    transition={
                        prefersReducedMotion
                            ? { duration: 0 }
                            : {
                                duration: 1.15,
                                delay: 0.22,
                                ease: [0.22, 1, 0.36, 1],
                            }
                    }
                >
                <div
                    id='heroLogo'
                    className={logoHover ? "is-active" : ""}
                    style={{
                        "--logo-rotate-x": logoTilt.rotateX,
                        "--logo-rotate-y": logoTilt.rotateY,
                    }}
                >
                    <img className="heroLogoBase" src={heroLogo} alt="Studio Blindfold logo" />
                </div>
                </motion.div>
                <motion.div
                    className="heroCtaReveal"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22, filter: "blur(10px)" }}
                    animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={
                        prefersReducedMotion
                            ? { duration: 0 }
                            : {
                                duration: 0.72,
                                delay: 0.72,
                                ease: [0.22, 1, 0.36, 1],
                            }
                    }
                >
                    <a
                        href={gmailComposeUrl}
                        className="heroCtaButton"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <span>let's chat</span>
                        <Mail size={16} strokeWidth={1.8} aria-hidden="true" />
                    </a>
                </motion.div>
            </div>
        </div>
    );
};

export default NewHero;
