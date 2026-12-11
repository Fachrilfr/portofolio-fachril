/**
 * @copyright 2025 fachrilfrmnsyh
 * @license Apache-2.0
 */

import { motion, useReducedMotion } from "motion/react";
import type { ExperienceType } from "@/types";

export const ExpCard = ({ item }: { item: ExperienceType }) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative group"
      initial={false}
      animate={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: reduceMotion ? 0 : 0.4 }}
    >
      <div className="absolute -left-7.5 top-2 size-3 bg-muted-foreground group-hover:bg-primary rounded-full transition duration-300"></div>

      <span className="text-zinc-500 dark:text-neutral-400 lining-nums group-hover:text-primary dark:group-hover:text-primary transition duration-300 text-xs font-semibold">
        {item.year}
      </span>

      <h3 className="text-lg font-semibold mt-1">{item.title}</h3>

      <p className="text-sm text-zinc-500 dark:text-neutral-400 mb-1">
        <span className="font-medium text-foreground">
          {item.institute}
        </span>
      </p>

      <p className="text-sm text-zinc-600 dark:text-neutral-400">{item.desc}</p>
    </motion.div>
  );
};