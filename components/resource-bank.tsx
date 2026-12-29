import { StatusAlert } from "@/components/resources-shared";
import { Skeleton } from "@/components/ui/skeleton";
import { DriveApiError, type DriveSubject } from "@/lib/drive";
import { LEVEL_NAMES } from "@/lib/drive-urls";
import { loadResourceBankFolders } from "@/lib/subject-data";

function folderNamePrefixesForSubject(subject: DriveSubject) {
  return subject.levels.flatMap((level) => {
    const levelNames =
      level === "IGCSE"
        ? ["IGCSE", "IG"]
        : level === "AL"
          ? ["AL", LEVEL_NAMES[level]]
          : [level];

    return subject.codes.flatMap((code) =>
      levelNames.map((levelName) => `${code}_${levelName}_`),
    );
  });
}

export function ResourceBankSkeleton() {
  return (
    <section aria-label="Resource Bank">
      <Skeleton className="mb-6 h-8 w-48" />
      <Skeleton className="h-[480px] w-full rounded-xl" />
    </section>
  );
}

export async function ResourceBank({ subject }: { subject: DriveSubject }) {
  let folders: Awaited<ReturnType<typeof loadResourceBankFolders>>;
  try {
    folders = await loadResourceBankFolders(
      folderNamePrefixesForSubject(subject),
    );
  } catch (error) {
    if (!(error instanceof DriveApiError)) throw error;

    return (
      <section aria-labelledby="resource-bank-heading">
        <h2
          id="resource-bank-heading"
          className="mb-6 font-bold tracking-tight text-2xl underline decoration-primary decoration-3 underline-offset-8"
        >
          Resource Bank
        </h2>
        <StatusAlert>{error.message}</StatusAlert>
      </section>
    );
  }

  return (
    <section aria-labelledby="resource-bank-heading">
      <h2
        id="resource-bank-heading"
        className="mb-6 font-bold tracking-tight text-2xl underline decoration-primary decoration-3 underline-offset-8"
      >
        Resource Bank
      </h2>
      {folders.length === 0 ? (
        <p className="text-muted-foreground">
          No resource bank folder was found for {subject.codes.join(" / ")}{" "}
          {subject.levels.join(" / ")} {subject.name}.
        </p>
      ) : (
        <>
          <p className="mb-6 text-muted-foreground">
            This section serves as a bank of resources donated to r/IGCSE by
            alumni students and teachers.
          </p>
          <div className="space-y-8">
            {folders.map((folder) => (
              <div key={folder.id}>
                {folders.length > 1 && (
                  <h3 className="mb-3 text-lg font-semibold">{folder.name}</h3>
                )}
                <iframe
                  src={`https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folder.id)}#list`}
                  title={`${folder.name} resource bank`}
                  loading="lazy"
                  className="h-[min(70vh,720px)] min-h-[400px] w-full rounded-xl border border-border/70 bg-background"
                />
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
