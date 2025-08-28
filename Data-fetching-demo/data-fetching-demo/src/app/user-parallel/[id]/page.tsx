import React from "react";

interface PostProps {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface AlbumProps {
  id: number;
  title: string;
  userId: number;
}

async function getUsersPosts(userId: string) {
  await new Promise((resolve)=>{
    setTimeout(resolve, 1000)
  })
  
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
  );
  return response.json();
}

async function getUsersAlbums(userId: string) {
   await new Promise((resolve)=>{
    setTimeout(resolve, 1000)
  })
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/albums?userId=${userId}`
  );
  return response.json();
}

const UserProfile = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
  const postData = await getUsersPosts(id);
  const albumData = await getUsersAlbums(id);
  const [posts, albums] = await Promise.all([postData, albumData]);

  return (
    <>
      <div className="p-4 max-w-7xl mx-auto">
        <h1 className="text-3xl font-extrabold mb-8 text-white">
          User Profile
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
          <div>
            <h2 className="text-2xl font-bold mb-4 text-white">Posts</h2>
            <div className="space-y-4">
              {posts.map((post: PostProps) => (
                <div
                  key={post.id}
                  className="bg-white shadow-md rounded-lg p-6"
                >
                  <h3 className="text-lg font-bold mb-3 text-gray-800 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {post.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">Albums</h2>
            <div className="space-y-4">
              {albums.map((album: AlbumProps) => {
                return (
                  <div
                    key={album.id}
                    className="bg-white shadow-md rounded-lg p-6"
                  >
                    <h3 className="text-lg font-bold mb-3 text-gray-800 leading-tight">
                      {album.title}
                    </h3>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserProfile;
