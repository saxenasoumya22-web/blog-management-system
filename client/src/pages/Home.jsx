import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/blogs")
      .then((res) => setBlogs(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredBlogs =
    selectedCategory === "All"
      ? blogs
      : blogs.filter(
          (blog) =>
            blog.category === selectedCategory
        );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Blog Management System
      </h1>

      <div className="flex flex-wrap gap-4 mb-8 justify-center">
        <button
          onClick={() => setSelectedCategory("All")}
          className="bg-black text-white px-4 py-2 rounded"
        >
          All
        </button>

        <button
          onClick={() =>
            setSelectedCategory("Latest Jobs")
          }
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Latest Jobs
        </button>

        <button
          onClick={() =>
            setSelectedCategory("Results")
          }
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Results
        </button>

        <button
          onClick={() =>
            setSelectedCategory("Admit Card")
          }
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Admit Card
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {filteredBlogs.map((blog) => (
          <div
            key={blog._id}
            className="border p-4 rounded shadow"
          >
            <img
              src="https://via.placeholder.com/300"
              alt="blog"
              className="w-full mb-3 rounded"
            />

            <h2 className="text-xl font-semibold mb-2">
              {blog.title}
            </h2>

            <div
              className="mb-3"
              dangerouslySetInnerHTML={{
                __html:
                  blog.content.substring(0, 100) +
                  "...",
              }}
            />

            <p className="text-sm text-gray-500 mb-3">
              Category: {blog.category}
            </p>

            <button
              onClick={() =>
                navigate("/blog", {
                  state: blog,
                })
              }
              className="bg-black text-white px-4 py-2 rounded"
            >
              Read More
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;