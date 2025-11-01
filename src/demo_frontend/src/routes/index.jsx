import { createFileRoute } from '@tanstack/react-router'
import { demo_backend } from '../../../declarations/demo_backend';
import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '../components/ui/button';


export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogs = async () => {
      const list = await demo_backend.blog_list([0n], [10n]);
      console.log(list);
      setBlogs(list);
    };
    fetchBlogs();
  }, []);
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Blogs</h1>
      {blogs.length === 0 ? (
        <p>No blogs found.</p>
      ) : (
        <ul className="space-y-2">
          {blogs.map((blog) => (
            <li
              key={blog.id}
              className="border p-2 rounded shadow cursor-pointer hover:bg-gray-100"
              onClick={() =>
                navigate({
                  from: Route.options.path,
                  to: '/blog/$blogId',
                  params: { blogId: blog.id }
                })
              }
            >
              <h2 className="font-semibold text-lg">{blog.title}</h2>
              <p>{blog.description}</p>
              <p className="text-sm text-gray-500">
                Author: {blog.author_id} | Published: {blog.published ? 'Yes' : 'No'}
              </p>
              <Button variant="outline">
                Read More
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}