import { useEffect, useState } from "react";
import axios from "axios";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

function Admin() {
  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  const fetchBlogs = async () => {
    const res = await axios.get(
      "http://localhost:5000/blogs"
    );

    setBlogs(res.data);
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newBlog = {
      title,
      content,
      category,
    };

    try {
      await axios.post(
        "http://localhost:5000/blogs",
        newBlog
      );

      alert("Blog Added Successfully");

      setTitle("");
      setContent("");
      setCategory("");

      fetchBlogs();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteBlog = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/blogs/${id}`
      );

      alert("Blog Deleted");

      fetchBlogs();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Admin Panel
      </h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 mb-10"
      >
        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-3 rounded"
        />

        <ReactQuill
          theme="snow"
          value={content}
          onChange={setContent}
          className="bg-white"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-3 rounded"
        >
          <option value="">
            Select Category
          </option>

          <option value="Latest Jobs">
            Latest Jobs
          </option>

          <option value="Results">
            Results
          </option>

          <option value="Admit Card">
            Admit Card
          </option>
        </select>

        <button className="bg-black text-white p-3 rounded">
          Add Blog
        </button>
      </form>

      <h2 className="text-2xl font-bold mb-4">
        All Blogs
      </h2>

      <div className="grid gap-4">
        {blogs.map((blog) => (
          <div
            key={blog._id}
            className="border p-4 rounded shadow"
          >
            <h3 className="text-xl font-semibold">
              {blog.title}
            </h3>

            <p className="text-sm text-gray-500 mb-3">
              {blog.category}
            </p>

            <button
              onClick={() =>
                deleteBlog(blog._id)
              }
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;