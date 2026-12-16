import worksDataRaw from "@/data/works.json";
import type { Collection, Photo, WorksData } from "@/types/portfolio";

const worksData: WorksData = worksDataRaw;

export function getWorksData(): WorksData {
  return worksData;
}

export function getCollections(): Collection[] {
  return worksData.collections;
}

export function getCollectionById(id: string): Collection | undefined {
  return worksData.collections.find((collection) => collection.id === id);
}

export function getAllPhotos(): Photo[] {
  return worksData.collections.flatMap((collection) => collection.photos);
}
