import { useLocation } from "react-router-dom";

function BlogDetails() {
  const location = useLocation();

  const blog = location.state;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">
        {blog.title}
      </h1>

      <p className="text-sm text-gray-500 mb-6">
        Category: {blog.category}
      </p>

      <div
        dangerouslySetInnerHTML={{
          __html: blog.content,
        }}
      />
    </div>
  );
}

export default BlogDetails;