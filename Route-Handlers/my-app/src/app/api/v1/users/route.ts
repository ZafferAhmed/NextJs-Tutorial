import { redirect } from "next/navigation";

type UserV1 = {
  id: string;
  email: string;
  fullName: string;
  createdAt: string;
  updatedAt: string;
};

export async function GET() {
  redirect("/api/v2/users");
  const users: UserV1[] = [
    {
      id: "550e8400-e29b-41d4-a716-446655440000",
      email: "M7hMl@example.com",
      fullName: "John Doe",
      createdAt: "2023-01-01T00:00:00.000Z",
      updatedAt: "2023-01-01T00:00:00.000Z",
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440001",
      email: "t8NlI@example.com",
      fullName: "Jane Doe",
      createdAt: "2023-01-01T00:00:00.000Z",
      updatedAt: "2023-01-01T00:00:00.000Z",
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440002",
      email: "cM1K9@example.com",
      fullName: "Bob Smith",
      createdAt: "2023-01-01T00:00:00.000Z",
      updatedAt: "2023-01-01T00:00:00.000Z",
    },
  ];
  return Response.json(users);
}
