
import LikeButton from "./LikeButton";

// Allow the page to wait for server data
export const instant = false;

async function getPost() {
  const response = await fetch(
    "https://dummyjson.com/products/1",
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  return response.json();
}

export default async function Home() {
  const post = await getPost();

  return (
    <div style={{ padding: "30px" }}>
      <h1>Next.js Server Component</h1>

      <h2>{post.title}</h2>
      <p>{post.description}</p>

      <hr />

      <LikeButton />
    </div>
  );
}
