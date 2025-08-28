import React, { Suspense } from "react";
import Author from "./author";

interface PostProps {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const PostSequential = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const Posts: PostProps[] = await response.json();
  const filteredPosts = Posts.filter((post) => post.id % 10 === 1);
  return (
    <>
      <div className="p-4 max-w-7xl mx-auto">
        <h1 className="text-3xl font-extrabold mb-8">Blog Posts</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
          {filteredPosts.map((posts) => {
            return (
              <div key={posts.id} className="bg-white shadow-md rounded-lg p-6">
                <h2 className="text-2xl font-bold mb-3 text-gray-800 leading-tight">
                  {posts.title}
                </h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {posts.body}
                </p>
                <Suspense
                  fallback={
                    <div className="text-gray-500 text-sm">
                      Loading author...
                    </div>
                  }
                >
                  <Author userId={posts.userId} />
                </Suspense>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default PostSequential;
