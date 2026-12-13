import { Link } from "react-router";
import { motion } from "motion/react";
import { Leaf } from "lucide-react";
import type { MenuItem } from "../types/types";

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  return (
    <motion.article
      className="card"
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4, boxShadow: "0 8px 20px rgba(0, 0, 0, 0.12)" }}
      transition={{ duration: 0.2 }}
    >
      <h3>{item.name}</h3>
      {item.vegetarian && (
        <p className="tag">
          <Leaf size={14} aria-hidden="true" /> Grænmetisréttur
        </p>
      )}
      <p>{item.description}</p>
      <p className="price">{item.price.toLocaleString("is-IS")} kr.</p>
      <Link to={`/matsedill/${item.id}`}>Skoða rétt</Link>
    </motion.article>
  );
}
