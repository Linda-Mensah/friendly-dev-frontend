import FeaturedProjects from "~/components/FeaturedProjects";
import type { Route } from "./+types/index";
import type {
  Post,
  Project,
  StrapiPost,
  StrapiProject,
  StrapiResponse,
} from "~/types";
import AboutPreview from "~/components/AboutPreview";
import LatestPosts from "~/components/LatestPosts";

const API_URL = import.meta.env.VITE_API_URL;

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Friendly Dev | Welcome" },
    { name: "description", content: "Custom Website Development" },
  ];
}

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ projects: Project[]; posts: Post[] }> {
  const [projectsRes, postsRes] = await Promise.all([
    fetch(`${API_URL}/projects?filters[featured][$eq]=true&populate=*`),
    fetch(`${API_URL}/posts?populate=*&sort=date:desc`),
  ]);

  if (!projectsRes.ok || !postsRes.ok)
    throw new Error("Failed to fetch projects or posts");

  const projectsJson: StrapiResponse<StrapiProject> = await projectsRes.json();

  const projects = projectsJson.data.map((item) => ({
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    description: item.description,
    image: item.image?.url ? item.image.url : "/images/no-image.jpg",
    url: item.url,
    date: item.date,
    category: item.category,
    featured: item.featured,
  }));

  const postsJson: StrapiResponse<StrapiPost> = await postsRes.json();

  const posts = postsJson.data.map((item) => ({
    id: item.id,
    documentId: item.documentId,
    slug: item.slug,
    title: item.title,
    excerpt: item.excerpt,
    body: item.body,
    date: item.date,
    image: item.image?.url ? item.image.url : "/images/no-image.jpg",
  }));

  return { projects, posts };
}

const HomePage = ({ loaderData }: Route.ComponentProps) => {
  const { projects, posts } = loaderData;

  return (
    <>
      <FeaturedProjects projects={projects} count={2} />
      <LatestPosts posts={posts} />
      <AboutPreview />
    </>
  );
};

export default HomePage;
