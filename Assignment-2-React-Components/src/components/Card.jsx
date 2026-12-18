
function Card({ title, description, tags, onSelect }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{description}</p>

      <div className="tags">
        {tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <button onClick={onSelect}>View Project</button>
    </div>
  );
}

export default Card;
