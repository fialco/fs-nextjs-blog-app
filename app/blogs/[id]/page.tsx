import { notFound } from "next/navigation";
import { getBlogWithUsersReadingListEntry } from "../../services/blogs";
import { blogToReadingList, incrementBlogLikes } from "@/app/actions/blogs";
import { Suspense } from "react";
import PageHeader from "@/app/components/PageHeader";
import Button from "@/app/components/Button";
import { auth } from "@/auth";

const BlogContent = async ({ params }: { params: Promise<{ id: string }> }) => {
  const session = await auth();
  const { id } = await params;
  const blog = await getBlogWithUsersReadingListEntry(Number(id));

  if (!blog) {
    notFound();
  }
  const readingListEntry = blog.readingList[0];

  return (
    <div data-testid="blog-detail">
      <PageHeader title={blog.title} data-testid="blog-title" />
      <p className="text-gray-500 mb-4 font-semibold" data-testid="blog-author">
        By {blog.author}
      </p>
      <div className="mb-4 flex gap-4 items-center">
        <p className="font-semibold">Likes: {blog.likes}</p>
        <form action={incrementBlogLikes}>
          <input type="hidden" name="id" value={blog.id} />
          <Button label="Like" />
        </form>
        {readingListEntry && session?.user ? (
          <Button label="Added to reading list" color="green" disabled={true} />
        ) : (
          <form action={blogToReadingList}>
            <input type="hidden" name="id" value={blog.id} />
            <Button
              label="Add to reading list"
              color="green"
              disabled={!session?.user}
            />
          </form>
        )}
      </div>
      <a href={blog.url} className="text-blue-600 hover:underline">
        {blog.url}
      </a>
    </div>
  );
};

const BlogPage = async (props: PageProps<"/blogs/[id]">) => {
  return (
    <Suspense fallback={<p>Loading blog...</p>}>
      <BlogContent params={props.params} />
    </Suspense>
  );
};

export default BlogPage;
