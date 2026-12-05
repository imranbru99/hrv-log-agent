import { PageIntro } from "@/components/bits";
import { PostForm } from "@/components/forms";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New post" };

export default async function NewPostPage() {
  await requirePermission("blog.write");
  return (
    <>
      <PageIntro kicker="Journal" title="Write a post about the log." lede="Keep it about typing numbers. Do not diagnose stress." />
      <PostForm />
    </>
  );
}
