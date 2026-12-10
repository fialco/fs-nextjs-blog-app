import { redirect } from "next/navigation";
import { generateToken, markBlogRead } from "../actions/me";
import PageHeader from "../components/PageHeader";
import Button from "../components/Button";
import { Suspense } from "react";
import { getCurrentUser } from "../services/session";
import { getUsersReadingList } from "../services/readingList";
import Link from "next/link";

const MeContent = async () => {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const readingList = await getUsersReadingList(user.id);

  const unreadBlogs = readingList.filter((blogs) => !blogs.read);
  const readBlogs = readingList.filter((blogs) => blogs.read);

  return (
    <div>
      <PageHeader title="My Profile" />
      <div className="mb-4 font-semibold">
        Name: <span className="text-gray-500">{user.name}</span>
      </div>
      <div className="mb-4 font-semibold">
        Username: <span className="text-gray-500">{user.username}</span>
      </div>
      <hr />
      <h3 className="text-2xl font-bold my-4">Reading List</h3>
      <div data-testid="unread-section">
        <p className="mb-4 font-semibold">Unread ({unreadBlogs.length})</p>
        {unreadBlogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-gray-200 p-3 mb-4 flex gap-2 items-center justify-between"
          >
            <Link
              href={`/blogs/${blog.blog.id}`}
              className="text-blue-600 hover:underline"
            >
              {blog.blog.title}
            </Link>
            <form action={markBlogRead}>
              <input type="hidden" name="blogId" value={blog.blog.id} />
              <Button label="Mark as read" color="green" />
            </form>
          </div>
        ))}
      </div>
      <div data-testid="read-section">
        <p className="mb-4 font-semibold">Read ({readBlogs.length})</p>
        {readBlogs.map((blog) => (
          <div key={blog.id} className="bg-gray-200 p-3 mb-4">
            <Link
              href={`/blogs/${blog.blog.id}`}
              className="text-blue-600 hover:underline"
            >
              {blog.blog.title}
            </Link>{" "}
          </div>
        ))}
      </div>
      <hr />
      <h3 className="text-2xl font-bold my-4">API Token</h3>
      <p className="text-gray-500 mb-4">Current token:</p>
      <div className="bg-gray-200 mb-4 p-2" data-testid="token">
        {user.token ?? "No token has been generated"}
      </div>
      <form action={generateToken}>
        <input type="hidden" name="username" value={user.username} />
        <Button label="Generate New Token" color="blue" />
      </form>
    </div>
  );
};

const MePage = async () => {
  return (
    <Suspense fallback={<p>Loading me...</p>}>
      <MeContent />
    </Suspense>
  );
};

export default MePage;
