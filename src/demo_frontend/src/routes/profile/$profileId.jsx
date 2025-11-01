import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from "react";
import { demo_backend } from '../../../../declarations/demo_backend';
import { Card } from '../../components/ui/card';
import { Spinner } from '../../components/ui/spinner';
import { Button } from '../../components/ui/button';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Input } from '../../components/ui/input';
import { Switch } from '../../components/ui/switch';
import { Textarea } from '../../components/ui/textarea';

export const Route = createFileRoute('/profile/$profileId')({
    component: () => <ProfileDetail />
})


export const ProfileDetail = () => {
    const { profileId } = Route.useParams();
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedBlog, setSelectedBlog] = useState({
        id: "",
        title: "",
        description: "",
        published: false
    });

    const deleteBlog = async (blogId) => {
        try {
            setLoading(true);
            await demo_backend.delete_blog_by_id(blogId);
            setBlogs(prevBlogs => prevBlogs.filter(blog => blog.id !== blogId));
        } catch (err) {
            console.error("Error deleting blog:", err);
        } finally {
            setLoading(false);
        }
    };

    const updateBlog = async () => {
        try {
            setLoading(true)
            const update_blog = {
                title: [selectedBlog.title],
                description: [selectedBlog.description],
                published: [selectedBlog.published]
            }
            const new_blog = await demo_backend.update_blog_by_id(selectedBlog.id, update_blog);
            console.log("Update Blog", new_blog);
            if (new_blog) {
                const updatedBlog = new_blog;
                setBlogs(prevBlogs =>
                    prevBlogs.map(b =>
                        String(b.id) === String(updatedBlog.id)
                            ? { ...b, ...updatedBlog }
                            : b
                    )
                );
            }
        } catch (err) {
            console.error("Error updating blog:", err);
        } finally {
            setLoading(false);
        }
    }

    const fetchBlog = async () => {
        if (!profileId) return;
        try {
            setLoading(true);
            const new_blogs = await demo_backend.get_blogs_by_author_id(profileId);
            console.log("Blog", new_blogs);

            if (new_blogs.length === 0) {
                setBlogs([]);
                return;
            }

            const updated_new_blogs = new_blogs.map(nb => {
                const createdAtMilli = Number(nb.created_at / 1_000_000n);
                const createdAtDate = new Date(createdAtMilli);
                const formattedCreatedAt = createdAtDate.toLocaleString('en-US', {
                    timeZone: 'America/New_York',
                    dateStyle: 'medium',
                    timeStyle: 'short',
                });

                return {
                    ...nb,
                    created_at: formattedCreatedAt,
                };
            });

            setBlogs(updated_new_blogs);
        } catch (err) {
            console.error("Error fetching blogs:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlog();
    }, [profileId]);

    return (
        <div className="p-4 w-full items-center h-screen">
            {loading ? (
                <div className="flex justify-center items-center">
                    <Card className="p-4 items-center">
                        <Spinner /> Loading
                    </Card>
                </div>
            ) : (
                <>
                    <div className=''>
                        <h1>Blog list</h1>
                        <hr />
                        {blogs.map(blog => (
                            <div key={blog.id}>
                                <Card className="p-4 mb-4">
                                    <div className='flex justify-between'>
                                        <h1 className="text-3xl font-bold mb-2">{blog.title}</h1>
                                        <p>Published: {blog.published ? 'Yes' : 'No'}</p>
                                    </div>
                                    <p className="text-gray-500 mb-4">Author: {blog.author_id}</p>
                                    <p>{blog.description.length > 20
                                        ? blog.description.slice(0, 20) + '...'
                                        : blog.description}</p>
                                    <p className="text-sm text-gray-400 mt-2">
                                        Created at: {blog.created_at}
                                    </p>
                                    <div className='flex justify-between'>
                                        <Button variant="outline">
                                            Read More
                                        </Button>
                                        <div className='flex gap-2'>
                                            <Dialog>
                                                <form>
                                                    <DialogTrigger asChild>
                                                        <Button variant="outline" onClick={() => setSelectedBlog(blog)}>Edit</Button>
                                                    </DialogTrigger>
                                                    <DialogContent className="sm:max-w-[425px]">
                                                        <DialogHeader>
                                                            <DialogTitle>Edit blog</DialogTitle>
                                                            <DialogDescription>
                                                                Make changes to your blog here. Click save when you&apos;re
                                                                done.
                                                            </DialogDescription>
                                                        </DialogHeader>
                                                        <div className="grid gap-4">
                                                            <div className="grid gap-3">
                                                                <Label htmlFor="name-1">Title</Label>
                                                                <Input id="name-1" name="name" value={selectedBlog.title} onChange={(e) => setSelectedBlog({ ...selectedBlog, title: e.target.value })} />
                                                            </div>
                                                            <div className="grid gap-3">
                                                                <Label htmlFor="username-1">Description</Label>
                                                                <Textarea value={selectedBlog.description} onChange={(e) => setSelectedBlog({ ...selectedBlog, description: e.target.value })} />
                                                            </div>
                                                            <div className="flex items-center space-x-2">
                                                                <Switch
                                                                    id="airplane-mode"
                                                                    checked={selectedBlog.published}
                                                                    onCheckedChange={(checked) =>
                                                                        setSelectedBlog({ ...selectedBlog, published: checked })
                                                                    }
                                                                />
                                                                <Label>Published</Label>
                                                            </div>
                                                        </div>
                                                        <DialogFooter>
                                                            <DialogClose asChild>
                                                                <Button variant="outline">Cancel</Button>
                                                            </DialogClose>
                                                            <Button type="submit" onClick={(e) => { e.preventDefault(); updateBlog() }}>Save changes</Button>
                                                        </DialogFooter>
                                                    </DialogContent>
                                                </form>
                                            </Dialog>
                                            <Dialog>
                                                <form>
                                                    <DialogTrigger asChild>
                                                        <Button variant="destructive">Delete</Button>
                                                    </DialogTrigger>
                                                    <DialogContent className="sm:max-w-[425px]">
                                                        <DialogHeader>
                                                            <DialogTitle>Delete blog</DialogTitle>
                                                            <DialogDescription>
                                                                Are you sure you want to delete this blog? This action cannot be undone.
                                                            </DialogDescription>
                                                        </DialogHeader>
                                                        <DialogFooter>
                                                            <DialogClose asChild>
                                                                <Button variant="outline">Cancel</Button>
                                                            </DialogClose>
                                                            <Button type="submit" onClick={() => deleteBlog(blog.id)}>Sure</Button>
                                                        </DialogFooter>
                                                    </DialogContent>
                                                </form>
                                            </Dialog>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};
