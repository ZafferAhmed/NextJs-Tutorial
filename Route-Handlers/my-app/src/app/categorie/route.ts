export const dynamic = "force-static";

export async function GET() {
  const categories = [
    { id: 1, name: "Categorie 1" },
    { id: 2, name: "Categorie 2" },
    { id: 3, name: "Categorie 3" },
    { id: 4, name: "Categorie 4" },
    { id: 5, name: "Categorie 5" },
    { id: 6, name: "Categorie 6" },
  ];

  return Response.json(categories);
}
