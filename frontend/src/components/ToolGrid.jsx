import ToolCard from "./ToolCard.jsx";

export default function ToolGrid({ tools, favourites, toggleFavourite }) {
  if (!tools.length) return <div className="empty-state">No tools found. Try a different search.</div>;
  return <div className="tool-grid">{tools.map((tool) => <ToolCard key={tool.id} tool={tool} favourite={favourites.includes(tool.id)} onFavourite={toggleFavourite}/>)}</div>;
}
