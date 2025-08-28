type UsersV2 = {
  id: string;
  email: string;
  fullName: string;
  createdAt: string;
  name: {
    first: string;
    last: string;
  };
  status: string;
  lastLoginAt: string;
  profile: {
    avatar: string;
    title: string;
    department: string;
  };
  preference: {
    language: string;
    timezone: string;
    emailNotification: boolean;
  };
};

export async function GET() {
  const users: UsersV2[] = [
    {
      id: "550e8400-e29b-41d4-a716-446655440000",
      email: "M7hMl@example.com",
      fullName: "John Doe",
      createdAt: "2023-01-01T00:00:00.000Z",
      name: {
        first: "John",
        last: "Doe",
      },
      status: "active",
      lastLoginAt: "2023-01-01T00:00:00.000Z",
      profile: {
        avatar: "https://example.com/avatar.jpg",
        title: "Software Engineer",
        department: "IT",
      },
      preference: {
        language: "en",
        timezone: "UTC",
        emailNotification: true,
      },
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440001",
      email: "t8NlI@example.com",
      fullName: "Jane Doe",
      createdAt: "2023-01-01T00:00:00.000Z",
      name: {
        first: "Jane",
        last: "Doe",
      },
      status: "active",
      lastLoginAt: "2023-01-01T00:00:00.000Z",
      profile: {
        avatar: "https://example.com/avatar.jpg",
        title: "Software Engineer",
        department: "IT",
      },
      preference: {
        language: "en",
        timezone: "UTC",
        emailNotification: true,
      },
    },
  ];
  return Response.json(users);
}
