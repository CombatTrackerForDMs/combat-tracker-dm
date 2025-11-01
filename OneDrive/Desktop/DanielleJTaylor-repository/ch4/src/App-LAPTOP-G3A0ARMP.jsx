import { PostList } from "./components/PostList.jsx";
import { CreatePost } from "./components/CreatePost.jsx";
import { PostFilter } from "./components/PostFilter.jsx";
import { PostSorting } from "./components/PostSorting.jsx";

const posts = [
  {
    title: "Hello Mongoose!",
    author: "Daniel Bugl",
    contents: "This post is stored in a MongoDB database using Mongoose.",
    tags: ["mongoose", "mongodb"],
  },
  {
    title: "Hello React!",
    author: "Daniel Bugl",
    contents: "React is rendering this page dynamically using components.",
    tags: ["react", "frontend"],
  },
];

export function App() {
  return (
    <div style={{ padding: 8 }}>
      <CreatePost />
      <br />
      <hr />
      Filter By:
      <PostFilter field="author" />
      <br />
      <PostSorting fields={["createdAt", "updatedAt"]} />
      <hr />
      <PostList posts={posts} />
    </div>
  );
}
