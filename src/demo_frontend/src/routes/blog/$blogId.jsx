// routes/blogDetail.jsx
import { createFileRoute } from '@tanstack/react-router';
import { demo_backend } from '../../../../declarations/demo_backend';
import { useEffect, useState } from 'react';
import ProtectedRoute from '../../components/ProtectedRoute';
import { Spinner } from '../../components/ui/spinner';
import { Card } from '../../components/ui/card';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/button';

export const Route = createFileRoute('/blog/$blogId')({
  component: () => (
    <ProtectedRoute>
      <BlogDetail />
    </ProtectedRoute>
  ),
})

export const BlogDetail = () => {
  const { user } = useAuth();
  const { blogId } = Route.useParams();
  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleDeleteComment = async (commentId) => {
    try {
      setLoading(true);
      const result = await demo_backend.delete_comment(commentId);
      if (result == true) {
        setComments(comments.filter(c => c.id != commentId));
      }else {
        console.error("Failed to delete comment");
      }
    }catch(err){
      console.error(err);
    }finally{
      setLoading(false);
    }
  }
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const blog1 = await demo_backend.get_blog_by_id(blogId);
        const comments1 = await demo_backend.comments_by_blog_id(blogId, [], []);
        console.log("Comments", comments1);
        if (blog1.length != 0) {
          let blog_details = blog1[0];
          const createdAtMilli = Number(blog_details.created_at / 1_000_000n);
          const createdAtDate = new Date(createdAtMilli);
          const formattedCreatedAt = createdAtDate.toLocaleString('en-US', {
            timeZone: 'America/New_York',
            dateStyle: 'medium',
            timeStyle: 'short'
          });
          const updatedBlog = {
            ...blog_details,
            created_at: formattedCreatedAt
          };

          setBlog(updatedBlog);
          if(comments1.length != 0) {
            const formatterComment = comments1.map(c => {
              const createdAtMilli = Number(c.created_at / 1_000_000n);
              const createdAtDate = new Date(createdAtMilli);
              const formattedCreatedAt = createdAtDate.toLocaleString('en-US', {
                timeZone: 'America/New_York',
                dateStyle: 'medium',
                timeStyle: 'short'
              });
              const updatedComment = {
                ...c,
                created_at: formattedCreatedAt
              };
              return updatedComment;
            })
            setComments(formatterComment);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [blogId]);

  return (
    <div className="p-4 w-full items-center h-screen">
      {loading ? (
        <div className="flex justify-center items-center">
          <Card className="p-4 items-center">
            <Spinner /> Loading
          </Card>
        </div>
      ) : blog ? (
        <>
          <h1 className="text-3xl font-bold mb-2">{blog.title}</h1>
          <p className="text-gray-500 mb-4">Author: {blog.author_id}</p>
          <p>{blog.description}</p>
          <p className="text-sm text-gray-400 mt-2">
            Created at: {blog.created_at}
          </p>
          {
            comments.length != 0 && comments.map((comment) => (
              <Card key={comment.id} className=" mt-2 p-4 items-center">
                <p className="text-gray-500 mb-4">Author: {comment.user_name}</p>
                <p>{comment.content}</p>
                <p className="text-sm text-gray-400 mt-2">
                  Created at: {comment.created_at}
                </p>
                {
                  comment.user_id === user?.id && (
                    <Button variant="destructive" onClick={() => handleDeleteComment(comment.id)}>Delete</Button>
                  )
                }
              </Card>
            ))
          }
        </>
      ) : (
        <p className="text-center text-gray-500 mt-10">No blog found.</p>
      )}
    </div>
  );
};
