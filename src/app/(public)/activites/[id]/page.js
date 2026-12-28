import { Suspense } from "react";
import { notFound } from "next/navigation";
import activities from "@/data/mock/activities";
import ActivityDetail from "@/components/activities/ActivityDetail/ActivityDetail";

async function ActivityDetailContent({ params }) {
  const { id } = await params;

  const activity = activities.find((item) => item.id === id);

  if (!activity) {
    notFound();
  }

  return <ActivityDetail activity={activity} />;
}

export default function ActivityDetailPage({ params }) {
  return (
    <Suspense fallback={<p>Chargement de l&apos;activité...</p>}>
      <ActivityDetailContent params={params} />
    </Suspense>
  );
}
