
function BlogCard({ post, onRead }) {
  return (
    <article className="blog-card">
      <span className="category">{post.category}</span>
      <h2>{post.title}</h2>
      <p>{post.excerpt}</p>

      <div className="blog-meta">
        <span>{post.author}</span>
        <span>{post.date}</span>
      </div>

      <button onClick={() => onRead(post)}>
        Read More →
      </button>
    </article>
  );
}

export default BlogCard;
