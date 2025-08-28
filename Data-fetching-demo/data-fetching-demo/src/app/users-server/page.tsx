import React from "react";

interface UserProps {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

const UsersServer = async () => {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  if (!response.ok) {
    throw new Error("failed to fetch data");
  }

  const Users: UserProps[] = await response.json();

  return (
    <>
      <div>
        <h1>Users Server Page</h1>
        <div className="flex gap-4 flex-wrap w-fit p-2 justify-center items-center">
          {Users.map((user) => {
            return (
              <div key={user.id} className="border p-2 rounded-xl w-68 h-40">
                <p>ID: {user.id}</p>
                <p>Name: {user.name}</p>
                <p>Username: {user.username}</p>
                <p>Email: {user.email}</p>
                <p>Phone : {user.phone.split("x")[0]}</p>
                <p>Website: {user.website}</p>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default UsersServer;
