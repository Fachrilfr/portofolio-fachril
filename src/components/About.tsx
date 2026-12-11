/**
 * @copyright 2025 fachrilfrmnsyh
 * @license Apache-2.0
 */

import { motion } from "motion/react";

import { fadeUp, staggerContainer } from "@/lib/animations";

import { SectionHeader } from "@/components/SectionHeader";

import { Button } from "@/components/ui/button";

export const About = () => {
    return (
        <motion.section
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, amount: 0.05}}
            variants={staggerContainer(0)}
            className='mt-20 scroll-mt-10'
            id='about'
        >
            <SectionHeader 
                subtitle='about'
                title='I build web apps that put AI to work.'
            />

            <motion.p
                variants={fadeUp}
                className='mt-4 text-zinc-600 dark:text-neutral-300'
            >
                I am Muhammad Fachril Firmansyah, a final-year Computer Science student at Binus University with a GPA of 3.86. I have a strong interest in software development and Artificial Intelligence, particularly in Computer Vision and Machine Learning, with experience working on several web-based projects throughout my studies.
            </motion.p>

            <motion.p
                variants={fadeUp}
                className='mt-2 text-zinc-600 dark:text-neutral-300'
            >
                My stack includes JavaScript, TypeScript, React, Next.js, and Node.js for web development, along with Python, Flask, TensorFlow, and OpenCV for Machine Learning and Computer Vision. Through these projects, I have gained experience building responsive applications and applying AI to practical problems.
            </motion.p>

            <motion.p
                variants={fadeUp}
                className='mt-2 text-zinc-600 dark:text-neutral-300'
            >
                I am preparing to pursue a career as a Software Engineer and AI Engineer, and I am open to internship, freelance, or entry-level opportunities. I am comfortable working both independently and in a team, and I am adaptable to dynamic work environments.
            </motion.p>

            <motion.div
                variants={fadeUp}
                transition={{ delay: 0.2}}
            >
                <Button className='mt-5' asChild>
                    <a href='#contact'>Contact Me</a>
                </Button>
            </motion.div>
        </motion.section>
    );
};
