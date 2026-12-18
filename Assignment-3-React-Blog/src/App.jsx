
import { useState } from "react";
import Header from "./components/Header";
import BlogCard from "./components/BlogCard";
import BlogDetails from "./components/BlogDetails";

const posts = [
  {
    id: 1,
    title: "Getting Started with React",
    category: "React",
    author: "Esakkimuthu",
    date: "December 2026",
    excerpt: "Learn the fundamentals of React and how components make frontend development easier.",
    content: "React is a JavaScript library used to build user interfaces. It allows developers to create reusable components and manage application state. Components, props and hooks are important concepts when learning React."
  },
  {
    id: 2,
    title: "Understanding JavaScript",
    category: "JavaScript",
    author: "Esakkimuthu",
    date: "December 2026",
    excerpt: "Explore variables, functions, arrays and the core concepts of JavaScript.",
    content: "JavaScript is a programming language used to make websites interactive. It supports variables, functions, objects, arrays and asynchronous programming."
  },
  {
    id: 3,
    title: "Building Your First Website",
    category: "Web Development",
    author: "Esakkimuthu",
    date: "December 2026",
    excerpt: "Discover how HTML, CSS and JavaScript work together to create websites.",
    content: "HTML creates the structure of a website. CSS controls its appearance, while JavaScript adds interaction. Together, these technologies form the foundation of frontend web development."
  },
  {
    id: 4,
    title: "Why Learn CSS Grid?",
    category: "Web Development",
    author: "Esakkimuthu",
    date: "December 2026",
    excerpt: "Understand how CSS Grid helps create responsive and organized layouts.",
    content: "CSS Grid is a layout system that helps developers arrange content in rows and columns. It is useful for building responsive page layouts."
  },
  {
    id: 5,
    title: "React State Explained",
    category: "React",
    author: "Esakkimuthu",
    date: "December 2026",
    excerpt: "Learn how React state updates the user interface when data changes.",
    content: "State is data managed by a React component. The useState hook allows a component to store and update information. When state changes, React updates the relevant interface."
  },
  {
    id: 6,
    title: "JavaScript Array Methods",
    category: "JavaScript",
    author: "Esakkimuthu",
    date: "December 2026",
    excerpt: "Explore useful array methods such as map, filter and find.",
    content: "JavaScript arrays provide useful methods for working with collections. map transforms elements, filter selects matching elements, and find returns the first matching element."
  }
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedPost, setSelectedPost] = useState(null);

  const categories = [
    "All",
    ...new Set(posts.map((post) => post.category))
  ];

  const filteredPosts = posts.filter((post) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      post.title.toLowerCase().includes(searchText) ||
      post.excerpt.toLowerCase().includes(searchText) ||
      post.content.toLowerCase().includes(searchText);

    const matchesCategory =
      category === "All" || post.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <Header />

      <main className="container">
        {selectedPost ? (
          <BlogDetails
            post={selectedPost}
            onBack={() => setSelectedPost(null)}
          />
        ) : (
          <>
            <section className="intro">
              <h1>Explore Our Blogs</h1>
              <p>Discover articles about programming and technology.</p>
            </section>

            <section className="filters">
              <input
                type="search"
                placeholder="Search blog posts..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </section>

            <p className="result-count">
              Showing {filteredPosts.length} blog posts
            </p>

            <section className="blog-grid">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <BlogCard
                    key={post.id}
                    post={post}
                    onRead={setSelectedPost}
                  />
                ))
              ) : (
                <p className="empty-message">
                  No blog posts found. Try another search.
                </p>
              )}
            </section>
          </>
        )}
      </main>

      <footer className="footer">
        © 2026 Esakkimuthu | DevBlogs
      </footer>
    </div>
  );
}

export default App;
