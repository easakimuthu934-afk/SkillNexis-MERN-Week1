
function BlogDetails({ post, onBack }) {
  return (
    <article className="blog-details">
      <button className="back-button" onClick={onBack}>
        ← Back to Blogs
      </button>

      <span className="category">{post.category}</span>
      <h1>{post.title}</h1>

      <p className="blog-meta">
        By {post.author} | {post.date}
      </p>

      <div className="full-content">
        {post.content}
      </div>
    </article>
  );
}

export default BlogDetails;
