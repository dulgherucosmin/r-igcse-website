import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  CardsIcon,
  EnvelopeSimpleIcon,
  GlobeIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { Fragment, Suspense, type ReactNode } from "react";
import PaperStructure from "@/components/PaperStructure";
import { ResourceBank, ResourceBankSkeleton } from "@/components/resource-bank";
import { ResourceGrid } from "@/components/resource-grid";
import {
  BackgroundArt,
  pageClassName,
} from "@/components/resources-shared";
import { type PageSection, SectionNav } from "@/components/section-nav";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  CategoryIcon,
  SUBJECT_COLOR_CLASSES,
  subjectColorOf,
} from "@/lib/categories";
import type { DriveResource, DriveSubject, SubjectLevel } from "@/lib/drive";
import { LEVEL_NAMES } from "@/lib/drive-urls";
import {
  assessmentTrackForLevel,
  findSubjectAssessment,
} from "@/lib/subject-assessments";
import {
  GLOBAL_LINKS,
  getSubjectId,
  SUBJECT_LINKS,
  type SubjectLinkType,
} from "@/lib/subject-links";
import { cn } from "@/lib/utils";

const LEVEL_ORDER: SubjectLevel[] = ["IGCSE", "AS", "IAS", "AL", "IAL"];
const STUDY_TOOL_CATEGORIES: {
  type: SubjectLinkType;
  title: string;
  icon: typeof GlobeIcon | typeof CardsIcon | typeof YoutubeLogoIcon;
}[] = [
  { type: "websites", title: "Websites", icon: GlobeIcon },
  { type: "flashcards", title: "Flashcards", icon: CardsIcon },
  { type: "youtube", title: "YouTube Channels", icon: YoutubeLogoIcon },
];

const sectionClassName =
  "scroll-mt-[calc(var(--site-header-height)+1.5rem)] rounded-xl outline-none";

function groupByLevel(resources: DriveResource[]) {
  return LEVEL_ORDER.map((level) => ({
    level,
    resources: resources.filter((resource) => resource.level === level),
  })).filter((group) => group.resources.length > 0);
}

export const subjectTitle = (subject: DriveSubject) =>
  `${subject.levels.map((level) => LEVEL_NAMES[level] ?? level).join(" / ")} ${subject.name}`;

export function SubjectBackLink() {
  return (
    <Link
      href="/resources"
      className={cn(
        buttonVariants({ variant: "ghost" }),
        "mb-8 -ml-2.5 text-muted-foreground",
      )}
    >
      <ArrowLeftIcon aria-hidden="true" />
      All subjects
    </Link>
  );
}

export function SubjectDetails({
  subject,
  resources,
  title,
  fullPagePath,
}: {
  subject: DriveSubject;
  resources: DriveResource[];
  title: ReactNode;
  fullPagePath?: string;
}) {
  const groups = groupByLevel(resources);
  const assessments =
    resources.length === 0
      ? []
      : subject.levels
          .map((level) =>
            findSubjectAssessment(subject.board, subject.name, level),
          )
          .filter(
            (
              assessment,
              index,
              entries,
            ): assessment is NonNullable<(typeof entries)[number]> =>
              assessment !== undefined &&
              entries.findIndex(
                (entry) =>
                  entry?.board === assessment.board &&
                  entry.subject === assessment.subject &&
                  entry.track === assessment.track,
              ) === index,
          );
  const subjectCode =
    subject.board === "CAIE"
      ? (assessments.find((assessment) => assessment.code)?.code ??
        subject.codes.join(" / "))
      : subject.codes.join(" / ");
  const subjectLinkIds = new Set<string>();
  for (const assessment of assessments) {
    const codes =
      assessment.code?.match(/[A-Z]*\d{4,}/gi) ??
      (assessment.code ? [assessment.code] : []);
    for (const code of codes) {
      subjectLinkIds.add(
        getSubjectId(assessment.board, assessment.track, code),
      );
    }
  }
  for (const level of subject.levels) {
    const track = assessmentTrackForLevel(subject.board, level);
    for (const code of subject.codes) {
      subjectLinkIds.add(getSubjectId(subject.board, track, code));
    }
  }
  const links = [
    ...GLOBAL_LINKS,
    ...[...subjectLinkIds].flatMap((id) => SUBJECT_LINKS[id]?.links ?? []),
  ].filter(
    (link, index, entries) =>
      entries.findIndex(
        (entry) =>
          entry.url === link.url &&
          entry.label === link.label &&
          entry.type === link.type,
      ) === index,
  );
  const linkGroups = STUDY_TOOL_CATEGORIES.map((category) => ({
    ...category,
    links: links.filter((link) => link.type === category.type),
  })).filter((category) => category.links.length > 0);
  // Only sections that are rendered below get a jump button.
  const sections: PageSection[] = [
    { id: "resources", label: "Resources" },
    ...(links.length > 0 ? [{ id: "study-tools", label: "Study Tools" }] : []),
    ...(assessments.length > 0
      ? [{ id: "papers-info", label: "Papers Info" }]
      : []),
    { id: "resource-bank", label: "Resource Bank" },
  ];

  return (
    <>
      <header className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 flex-col gap-6 sm:flex-row sm:items-center">
          <div
            className={cn(
              "grid size-20 shrink-0 place-items-center rounded-2xl",
              SUBJECT_COLOR_CLASSES[subjectColorOf(subject.name)],
            )}
          >
            <CategoryIcon category={subject.category} size={40} />
          </div>
          <div className="min-w-0">
            {title}
            <div
              className="mt-0 flex flex-wrap gap-2"
              data-ai-content={`${subjectCode} · ${subject.board} · ${resources.length} ${resources.length === 1 ? "resource" : "resources"}`}
            >
              <Badge variant="secondary">
                {subject.board} {subjectCode}
              </Badge>
              <Badge variant="outline">
                {resources.length}{" "}
                {resources.length === 1
                  ? "published resource"
                  : "published resources"}
              </Badge>
            </div>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2 lg:mt-3.5">
          <Link href="/opportunities" className={buttonVariants()}>
            Contribute a resource
          </Link>
          <a
            href="mailto:igcseresources.1@gmail.com"
            className={buttonVariants({ variant: "outline" })}
          >
            <EnvelopeSimpleIcon aria-hidden="true" />
            Report a mistake
          </a>
        </div>
      </header>

      <p className="mt-8 text-muted-foreground">
        {resources.length === 0
          ? "Explore useful study tools and our alumni resource bank."
          : "Every published resources has been thoroughly reviewed and made by alumni IGCSE/A Level students who have sat through these examinations. "}
      </p>

      <SectionNav sections={sections} fullPagePath={fullPagePath} />

      <Separator className="my-10" />

      <section
        id="resources"
        aria-labelledby="resources-heading"
        tabIndex={-1}
        className={sectionClassName}
      >
        <h2
          id="resources-heading"
          className="mb-6 font-bold tracking-tight text-2xl underline decoration-primary decoration-3 underline-offset-8"
        >
          Published Resources
        </h2>
        {groups.length === 0 ? (
          <p className="text-muted-foreground">
            r/IGCSE does not have any official resources for this subject yet.
            You could be the first resource creator!
          </p>
        ) : (
          <div className="space-y-12">
            {groups.map((group) => (
              <section
                key={group.level}
                aria-labelledby={`level-${group.level}`}
              >
                <h3
                  id={`level-${group.level}`}
                  className="mb-5 text-xl tracking-tight"
                >
                  For {LEVEL_NAMES[group.level] ?? group.level}
                </h3>
                <ResourceGrid subject={subject} resources={group.resources} />
              </section>
            ))}
          </div>
        )}
      </section>

      {links.length > 0 && (
        <>
          <Separator className="my-10" />
          <section
            id="study-tools"
            aria-labelledby="study-tools-heading"
            tabIndex={-1}
            className={sectionClassName}
          >
            <h2
              id="study-tools-heading"
              className="mb-4 font-bold tracking-tight text-2xl underline decoration-primary decoration-3 underline-offset-8"
            >
              Other Study Material
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Below we have put together a list of study tools, websites, and
              youtube channels that we believe can assist you in your studies.
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {linkGroups.map((group) => (
                <li key={group.type}>
                  <Card className="h-full ring-0 shadow-none dark:shadow-none">
                    <CardHeader className="flex flex-row items-center gap-3">
                      <group.icon
                        aria-hidden="true"
                        className="size-5 text-primary"
                      />
                      <CardTitle>{group.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {group.links.map((link) => (
                          <li key={JSON.stringify([link.url, link.label])}>
                            <a
                              href={link.url}
                              target={
                                link.url.startsWith("http")
                                  ? "_blank"
                                  : undefined
                              }
                              rel={
                                link.url.startsWith("http")
                                  ? "noreferrer"
                                  : undefined
                              }
                              className="group flex items-start justify-between gap-3 rounded-md text-sm underline-offset-4 hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                            >
                              <span>
                                {link.label}
                                {link.description && (
                                  <span className="mt-1 block text-muted-foreground">
                                    {link.description}
                                  </span>
                                )}
                              </span>
                              <ArrowUpRightIcon
                                aria-hidden="true"
                                className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                              />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      {assessments.map((assessment, index) => (
        <Fragment
          key={`${assessment.board}-${assessment.subject}-${assessment.track}`}
        >
          <Separator className="my-10" />
          <PaperStructure
            assessment={assessment}
            id={
              index === 0
                ? "papers-info"
                : `papers-info-${assessment.track.toLowerCase()}`
            }
          />
        </Fragment>
      ))}
      <Separator className="my-10" />
      <div id="resource-bank" className={sectionClassName}>
        <Suspense fallback={<ResourceBankSkeleton />}>
          <ResourceBank subject={subject} />
        </Suspense>
      </div>
    </>
  );
}

export const subjectTitleClassName =
  "text-4xl leading-tight font-black tracking-tight md:text-5xl";

export default function SubjectResources({
  subject,
  resources,
}: {
  subject: DriveSubject;
  resources: DriveResource[];
}) {
  return (
    <main className={pageClassName}>
      <BackgroundArt />
      <SubjectBackLink />
      <SubjectDetails
        subject={subject}
        resources={resources}
        title={
          <h1 className={subjectTitleClassName}>{subjectTitle(subject)}</h1>
        }
      />
    </main>
  );
}
