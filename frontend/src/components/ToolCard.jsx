import { Link } from "react-router-dom";
import { ArrowUpRight, Heart } from "lucide-react";
import Icon from "./Icon.jsx";

export default function ToolCard({ tool, favourite, onFavourite }) {
  return (
    <article className="tool-card">
      <Link className="tool-card-link" to={`/tools/${tool.id}`} aria-label={`Open ${tool.name}`}>
        <span className="tool-icon"><Icon name={tool.icon} size={22}/></span>
        <span className="card-arrow"><ArrowUpRight size={17}/></span>
        <span className="tool-category">{tool.category}</span>
        <strong>{tool.name}</strong>
        <span className="tool-description">{tool.description}</span>
      </Link>
      <button className={`favourite-button ${favourite ? "is-favourite" : ""}`} onClick={() => onFavourite(tool.id)} aria-label={favourite ? "Remove from favourites" : "Add to favourites"}>
        <Heart size={17} fill={favourite ? "currentColor" : "none"}/>
      </button>
    </article>
  );
}
