import { comments } from "../data";
import type { NextRequest } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const id = Number(resolvedParams.id);
  const comment = comments.find((comment) => comment.id === id);

  if (!comment) {
    return new Response(JSON.stringify({ message: "Comment not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  return Response.json(comment);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const id = Number(resolvedParams.id);
  const body = await req.json();
  const { text } = body;

  const index = comments.findIndex((comment) => comment.id === id);
  if (index === -1) {
    return new Response(JSON.stringify({ message: "Comment not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  comments[index].text = text;
  return Response.json(comments[index]);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const id = Number(resolvedParams.id);
  const index = comments.findIndex((comment) => comment.id === id);

  if (index === -1) {
    return new Response(JSON.stringify({ message: "Comment not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  const deletedComment = comments.splice(index, 1);
  return Response.json(deletedComment);
}