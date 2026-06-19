import { readFile } from "node:fs/promises";
import path from "node:path";
import { AppShell } from "@/components/AppShell";
import { HotelNarrativeDashboard } from "@/components/HotelNarrativeDashboard";
import type { SpaceData } from "@/lib/space";

async function loadInitialSpaceData(): Promise<SpaceData> {
  const filePath = path.join(process.cwd(), "public", "data", "space_4method.json");
  return JSON.parse(await readFile(filePath, "utf-8")) as SpaceData;
}

export default async function Page() {
  const data = await loadInitialSpaceData();
  return (
    <AppShell page="explore">
      <HotelNarrativeDashboard initialData={data} />
    </AppShell>
  );
}
