import { ArrowLeftIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import PaperStructure from "@/components/PaperStructure";
import { ResourceGrid } from "@/components/resource-grid";
import {
  BackgroundArt,
  EmptyState,
  pageClassName,
} from "@/components/resources-shared";
import { type PageSection, SectionNav } from "@/components/section-nav";
import { TextLink } from "@/components/text-link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  CategoryIcon,
  SUBJECT_COLOR_CLASSES,
  subjectColorOf,
} from "@/lib/categories";
import type { DriveResource, DriveSubject, SubjectLevel } from "@/lib/drive";
import { LEVEL_NAMES } from "@/lib/drive-urls";
import { findSubjectAssessment } from "@/lib/subject-assessments";
import {
  GLOBAL_LINKS,
  getSubjectId,
  SUBJECT_LINKS,
} from "@/lib/subject-links";
import { cn } from "@/lib/utils";

const LEVEL_ORDER: SubjectLevel[] = ["IGCSE", "AS", "IAS", "AL", "IAL"];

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
}: {
  subject: DriveSubject;
  resources: DriveResource[];
  title: ReactNode;
}) {
  const groups = groupByLevel(resources);
  const assessments = subject.levels
    .map((level) => findSubjectAssessment(subject.board, subject.name, level))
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
  const links = [
    ...assessments.flatMap((assessment) =>
      assessment.code
        ? (SUBJECT_LINKS[
            getSubjectId(assessment.board, assessment.track, assessment.code)
          ]?.links ?? [])
        : [],
    ),
    ...GLOBAL_LINKS,
  ].filter(
    (link, index, entries) =>
      entries.findIndex(
        (entry) =>
          entry.url === link.url &&
          entry.label === link.label &&
          entry.provider === link.provider,
      ) === index,
  );
  // Only sections that are rendered below get a jump button.
  const sections: PageSection[] = [
    { id: "resources", label: "Resources" },
    ...(links.length > 0 ? [{ id: "study-tools", label: "Study Tools" }] : []),
    ...(assessments.length > 0
      ? [{ id: "papers-info", label: "Papers Info" }]
      : []),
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
              className="mt-3 flex flex-wrap gap-2"
              data-ai-content={`${subjectCode} · ${subject.board} · ${resources.length} ${resources.length === 1 ? "resource" : "resources"}`}
            >
              <Badge variant="secondary">
                {subjectCode}
              </Badge>
              <Badge variant="secondary">{subject.board}</Badge>
              <Badge variant="outline">
                {resources.length}{" "}
                {resources.length === 1 ? "resource" : "resources"}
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
        Every resource is written by volunteer students who sat the exam.
      </p>

      <SectionNav sections={sections} />

      <Separator className="my-10" />

      <section
        id="resources"
        aria-labelledby="resources-heading"
        tabIndex={-1}
        className={sectionClassName}
      >
        <h2 id="resources-heading" className="sr-only">
          Resources
        </h2>
        {groups.length === 0 ? (
          <EmptyState title="No resources for this subject yet." />
        ) : (
          <div className="space-y-12">
            {groups.map((group) => (
              <section
                key={group.level}
                aria-labelledby={`level-${group.level}`}
              >
                <h3
                  id={`level-${group.level}`}
                  className="mb-5 text-xl font-bold tracking-tight"
                >
                  {LEVEL_NAMES[group.level] ?? group.level}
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
              className="mb-3 text-xl font-bold tracking-tight"
            >
              Study tools
            </h2>
            <p className="max-w-3xl leading-relaxed text-muted-foreground">
              Explore these study tools and websites:
            </p>
            <ul className="mt-4 max-w-3xl space-y-3">
              {links.map((link) => (
                <li
                  key={JSON.stringify([link.url, link.label, link.provider])}
                  className="flex flex-col items-start gap-1"
                >
                  <TextLink href={link.url}>{link.label}</TextLink>
                  {link.provider && (
                    <span className="text-sm text-muted-foreground">
                      Provided by {link.provider}
                    </span>
                  )}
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
