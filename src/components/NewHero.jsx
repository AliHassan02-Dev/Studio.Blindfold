'use client';
import { CONTACT_EMAIL } from '../utils/contact';

import React from 'react';
import { Mail } from 'lucide-react';
import Link from 'next/link';
import { motion, useReducedMotion } from "framer-motion";
import { useLayout } from '../context/LayoutContext';
import HeatLogo from './HeatLogo';
import "./NewHero.css"

const HeroIcon = "/assets/home/hero-icon.webp";

const NewHero = (props) => {
    const context = useLayout();
    const setLoaded = props.setLoaded ?? context.setLoaded;
    const prefersReducedMotion = useReducedMotion();
    const logoRef = React.useRef(null);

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
                filter: "blur(16px)",
            },
            animate: {
                opacity: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
            },
        };

    const tiltLogo = (rotateX, rotateY) => {
        logoRef.current?.style.setProperty("--logo-rotate-x", `${rotateX}deg`);
        logoRef.current?.style.setProperty("--logo-rotate-y", `${rotateY}deg`);
    };

    const handleHeroMove = (event) => {
        if (event.pointerType !== "mouse" || prefersReducedMotion) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        tiltLogo((0.5 - y) * 34, (x - 0.5) * 38);
    };

    return (
        <div
            className="heroSection"
            onPointerMove={handleHeroMove}
            onPointerLeave={() => tiltLogo(0, 0)}
        >
            <div className="heroWrapper">
                <motion.img
                    id='heroIcon'
                    src={HeroIcon}
                    alt="Studio Blindfold creative studio icon"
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
                    ref={logoRef}
                >
                    <HeatLogo />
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
                    <div className="heroPositioning">
                        <h1>We create brands that refuse to blend in.</h1>
                        <p>Brand identity, websites, apps, motion and publishing design for businesses, authors and agency teams worldwide.</p>
                    </div>
                    <div className="heroCtaActions">
                        <Link href="/contact" className="heroCtaButton">
                            <span>Start a project</span>
                            <Mail size={16} strokeWidth={1.8} aria-hidden="true" />
                        </Link>
                        <Link href="/work/websites" className="heroWorkLink">View our work</Link>
                    </div>
                </motion.div>
            </div>
            <div className="heroCorners">
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                <Link href="/contact" className="heroCorners__open">Open for new projects</Link>
            </div>
        </div>
    );
};

export default NewHero;
