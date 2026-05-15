// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const Blog = () => {
//   const [posts, setPosts] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState("All");

//   useEffect(() => {
//     // Replace with your backend API
//     const fetchPosts = async () => {
//       try {
//         const response = await axios.get("http://localhost:5000/api/blogs");
//         setPosts(response.data.data); // assuming { data: [...] }
//       } catch (err) {
//         console.error("Error fetching posts:", err);
//       }
//     };

//     fetchPosts();
//   }, []);

//   // Generate categories dynamically
//   const categories = ["All", ...new Set(posts.map(post => post.category))];

//   const filteredPosts =
//     selectedCategory === "All"
//       ? posts
//       : posts.filter(post => post.category === selectedCategory);

//   return (
//     <section className="py-16 px-6 md:px-12 bg-gray-50 min-h-screen">
//       <div className="text-center mb-12">
//         <p className="text-amber-400 uppercase tracking-[4px] mb-3">Blog</p>
//         <h2 className="text-3xl md:text-5xl font-bold">Photography Insights</h2>
//       </div>

//       {/* Category Tabs */}
//       <div className="flex justify-center gap-4 mb-12 flex-wrap">
//         {categories.map(cat => (
//           <button
//             key={cat}
//             onClick={() => setSelectedCategory(cat)}
//             className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
//               selectedCategory === cat
//                 ? "bg-amber-400 text-black"
//                 : "bg-gray-300 text-gray-700 hover:bg-gray-400"
//             }`}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       {/* Blog Posts Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//         {filteredPosts.map(post => (
//           <div key={post._id} className="bg-white shadow-lg rounded-2xl overflow-hidden">
//             <img
//               src={`http://localhost:5000/${post.image}`}
//               alt={post.title}
//               className="w-full h-64 object-cover"
//             />
//             <div className="p-6">
//               <h3 className="text-xl font-bold mb-2">{post.title}</h3>
//               <p className="text-gray-600 mb-4">{post.description}</p>
//               <span className="text-sm text-gray-400">{post.category}</span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Blog;


import React from "react";
import { Link } from "react-router-dom";
import blogbg from "../../public//blogbg.jpg"; // local background

const blogPosts = [
  {
    id: 1,
    title: "The Art of Portrait Photography",
    image: "https://images.unsplash.com/photo-1520390138845-fd2d229dd553?q=80&w=1032&auto=format&fit=crop",
    excerpt: "Learn how to capture stunning portraits with light, composition, and emotion.",
    date: "May 10, 2026",
    fullText: "Full content of The Art of Portrait Photography. Here you can explain lighting, composition, camera settings, and professional tips."
  },
  {
    id: 2,
    title: "Landscape Photography Tips",
    image: "https://images.unsplash.com/photo-1493863641943-9b68992a8d07?q=80&w=858&auto=format&fit=crop",
    excerpt: "Explore techniques for capturing breathtaking landscapes.",
    date: "May 8, 2026",
    fullText: "Full content of Landscape Photography Tips. Discuss camera angles, timing, light, and gear for amazing landscape shots."
  },
  {
    id: 3,
    title: "Choosing the Right Camera for Your Studio",
    image: "https://plus.unsplash.com/premium_photo-1668383207771-dcf6e2d520f5?q=80&w=436&auto=format&fit=crop",
    excerpt: "A guide to selecting the perfect camera for your photography studio.",
    date: "May 5, 2026",
    fullText: "Full content on Choosing the Right Camera for Your Studio. Discuss DSLR vs Mirrorless, lenses, lighting, and budget tips."
  }
];

const Blog = () => {
  return (
    <div 
      style={{ 
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", 
        color: "#fff",
        minHeight: "100vh",
        backgroundImage: `url(${blogbg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "60px 20px",
        position: "relative"
      }}
    >
      <div style={{ 
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: "rgba(0,0,0,0.6)",
        zIndex: 1
      }}></div>

      <div style={{ position: "relative", zIndex: 2, maxWidth: "1200px", margin: "0 auto" }}>
        <header style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h1 style={{ fontSize: "3.5rem", margin: "0 0 10px 0" }}>Photography Studio Blog</h1>
          <p style={{ fontSize: "1.2rem", color: "#ddd" }}>Tips, inspiration, and behind-the-scenes from our studio</p>
        </header>

        <div style={{ display: "grid", gap: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
          {blogPosts.map(post => (
            <div key={post.id} style={{ 
              backgroundColor: "rgba(255, 255, 255, 0.1)", 
              borderRadius: "10px", 
              overflow: "hidden", 
              backdropFilter: "blur(8px)", 
              transition: "transform 0.3s, box-shadow 0.3s",
              cursor: "pointer"
            }}>
              <img src={post.image} alt={post.title} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
              <div style={{ padding: "1rem" }}>
                <h2 style={{ margin: "0 0 0.5rem 0", color: "#fff" }}>{post.title}</h2>
                <p style={{ fontSize: "0.9rem", color: "#ccc" }}>{post.date}</p>
                {/* Show only first 100 chars */}
                <p style={{ color: "#eee" }}>
                  {post.excerpt.length > 100 ? post.excerpt.slice(0, 100) + "..." : post.excerpt}
                </p>
                <Link to={`/blogdetails/${post.id}`} style={{ textDecoration: "none" }}>
                  <button style={{ 
                    marginTop: "1rem", 
                    padding: "0.5rem 1rem", 
                    backgroundColor: "#ff6b6b", 
                    color: "#fff", 
                    border: "none", 
                    borderRadius: "4px", 
                    cursor: "pointer",
                    fontWeight: "bold"
                  }}>
                    Read More
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Blog;