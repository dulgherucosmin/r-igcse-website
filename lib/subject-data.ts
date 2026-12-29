import { cacheLife } from "next/cache";
import {
  findResourceBankFolders,
  getSubjectResources,
  listDriveResources,
  listSubjects,
} from "@/lib/drive";

export async function loadSubject(id: string) {
  "use cache";
  cacheLife("hours");
  return getSubjectResources(id);
}

export async function loadAllResources() {
  "use cache";
  cacheLife("hours");
  return listDriveResources();
}

export async function loadSubjects() {
  "use cache";
  cacheLife("hours");
  return listSubjects().catch(() => []);
}

export async function loadResourceBankFolders(folderNames: string[]) {
  "use cache";
  cacheLife("hours");
  return findResourceBankFolders(folderNames);
}

export async function subjectParams() {
  const subjects = await loadSubjects();
  return subjects.map((subject) => ({ subject: subject.id }));
}
