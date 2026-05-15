import React from "react";
import { useParams, Link } from "react-router-dom";
import blogbg from "../../public/blogbg.jpg";

const blogPosts = [
  {
    id: 1,
    title: "The Art of Portrait Photography",
    image: "https://images.unsplash.com/photo-1520390138845-fd2d229dd553?q=80&w=1032&auto=format&fit=crop",
    date: "May 10, 2026",
    fullText: "Photography is an art form that allows us to capture moments, emotions, and stories in a single frame. Whether you are exploring the majestic peaks of the mountains, strolling through the bustling streets of a city, or experimenting with creative lighting in a studio, every photograph tells a unique story. Understanding light, composition, and timing is essential to elevate your photography from simple snapshots to compelling visual narratives. Light is not just about brightness; it is about direction, color, and mood. Soft, diffused light can enhance the subtle textures of a landscape, while harsh, directional light can create dramatic shadows and contrast. Paying attention to how light interacts with your subject can transform an ordinary scene into a breathtaking image. Composition is another key element. Framing your subject using the rule of thirds, leading lines, or natural frames can guide the viewer’s eye and create a sense of balance and harmony. It is important to experiment with angles, perspectives, and focal lengths to discover new ways of presenting familiar subjects. Photography is also about timing—the decisive moment when everything aligns perfectly, capturing movement, expression, or an unexpected element that brings your image to life. Developing patience and observing your surroundings carefully can lead to remarkable discoveries that others might overlook. Beyond technical skills, photography is about storytelling. Every photograph should convey a message or evoke an emotion. Whether you aim to document reality, inspire creativity, or provoke thought, your images should reflect your personal vision. Consistency in style and editing can help establish a recognizable voice in your photography, while also allowing you to explore different genres, such as portrait, landscape, street, or macro photography. Modern photography also involves understanding the tools at your disposal. Cameras, lenses, and accessories are important, but they are just extensions of your vision. Learning how to use your gear effectively—adjusting aperture, shutter speed, ISO, and focus—gives you control over the final image. Post-processing is equally significant; subtle adjustments in color grading, exposure, and contrast can enhance your work without overpowering the original scene. Above all, photography is a continuous journey of learning and experimentation. Embrace mistakes as opportunities to improve, seek inspiration from other artists, and push the boundaries of your creativity. The world offers endless possibilities for exploration, and through your lens, you can capture and share the beauty, complexity, and diversity of life. By dedicating time, practice, and attention to every shot, you can create images that resonate deeply with viewers, leaving lasting impressions and inspiring others to see the world through your perspective."
  },
  {
    id: 2,
    title: "Landscape Photography Tips",
    image: "https://images.unsplash.com/photo-1493863641943-9b68992a8d07?q=80&w=858&auto=format&fit=crop",
    date: "May 8, 2026",
    fullText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus sodales, neque in gravida dictum, arcu purus pretium risus, ut posuere neque magna ac purus. Curabitur sit amet lacinia leo. Fusce sagittis, elit id laoreet imperdiet, est urna fringilla est, sed fermentum velit libero nec erat. Mauris id felis nec leo dictum tincidunt. Sed pulvinar libero non purus porta, eget malesuada lacus bibendum. Phasellus bibendum nulla ut risus luctus, ut vulputate urna lacinia. Donec at nisi et leo efficitur euismod non in massa. Praesent dapibus magna id purus pulvinar, a porta ligula elementum. Vestibulum ac urna at urna efficitur sollicitudin. Sed sed felis vel quam euismod tempus. Nam vulputate varius mi. Suspendisse potenti. Integer a turpis non leo cursus imperdiet."
  },
  {
    id: 3,
    title: "Choosing the Right Camera for Your Studio",
    image: "https://plus.unsplash.com/premium_photo-1668383207771-dcf6e2d520f5?q=80&w=436&auto=format&fit=crop",
    date: "May 5, 2026",
    fullText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
  }
];

const BlogDetails = () => {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === parseInt(id));

  if (!post)
    return (
      <p className="text-center text-white mt-12">Post not found</p>
    );

  return (
    <div
      className="min-h-screen flex items-center justify-center px-5 py-20 relative font-sans text-white"
      style={{ backgroundImage: `url(${blogbg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/75 z-10"></div>

       {/* Card Container */}
      <div className="relative z-20 max-w-4xl mt-20 w-full bg-[#1e1e1e]/85 rounded-xl shadow-2xl overflow-hidden">
        
        {/* Top Section: Image + Title + Date */}
       {/* Top Section: Image left, Text right */}
<div className="flex flex-col md:flex-row items-start">
  {/* Left: Image */}
  <div className="md:flex-1 w-full md:w-1/2">
    <img
      src={post.image}
      alt={post.title}
      className="w-full h-80 object-cover rounded-l-xl md:rounded-l-xl md:rounded-r-none"
    />
  </div>

  {/* Right: Text */}
  <div className="md:flex-1 w-full md:w-1/2 p-6 flex flex-col justify-center">
    <Link
      to="/"
      className="text-rose-400 font-bold mb-2 inline-block hover:text-rose-300 transition-colors"
    >
      ← Back to Blog
    </Link>
    <h1 className="text-3xl md:text-4xl font-bold mb-2">{post.title}</h1>
    <p className="text-sm text-gray-400">{post.date}</p>
  </div>
</div>

        {/* Bottom Section: Full Description */}
        <div className="p-6 border-t border-gray-700">
          <p className="text-gray-200 leading-relaxed text-justify">{post.fullText}</p>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;