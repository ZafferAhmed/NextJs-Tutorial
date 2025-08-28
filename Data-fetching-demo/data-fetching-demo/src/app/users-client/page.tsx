"use client";

import React, { useEffect, useState } from "react";

interface UserProps {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

const UserClient = () => {
  const [Users, setUsers] = useState<UserProps[]>([]);
  const [loading, setloading] = useState(true);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("failed to fetch data");
      } else {
        const data = await response.json();
        console.log("Response", data);
        setUsers(data);
      }
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("something went wrong");
      }
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (error) {
    return (
      <div className="flex items-center justify-center w-full h-screen">
        {error.toString()}
      </div>
    );
  }

  return (
    <>
      <h1>User Client</h1>
      {loading ? (
        <div className="flex items-center justify-center text-red-500 h-screen">
          <h1 className="text-2xl font-bold">Loading ...</h1>
        </div>
      ) : (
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
      )}
    </>
  );
};

export default UserClient;
