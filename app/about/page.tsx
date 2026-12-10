import { ArrowRightIcon, BooksIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { TextLink } from "@/components/text-link";
import Timeline from "@/components/timeline";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { socials } from "@/data/footer";
import { stats } from "@/data/home";
import { timeline } from "@/data/timeline";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata("/about");

const publishedResources =
  stats.find((stat) => stat.label === "Published Resources")?.value ?? "100+";

const facts = [...stats, { label: "Cost to students", value: "Free" }];

function Row({
  id,
  title,
  children,
}: {
  id: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id}>
      <Separator />
      <div className="grid gap-6 py-10 md:grid-cols-[minmax(0,280px)_1fr] md:gap-12">
        <h2 id={id} className="text-2xl font-bold tracking-tight">
          {title}
        </h2>
        <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground">
          {children}
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <main className="page-container pt-12 pb-24 md:pt-20">
      <header className="max-w-3xl">
        <h1 className="text-4xl leading-tight font-black tracking-tight md:text-6xl">
          Built by students, for students
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          r/IGCSE is a student-run community for CAIE and Edexcel IGCSE, O Level
          and AS/A Level students around the world, with notes, subject guides,
          study sessions and help from people who have sat the same exams.
        </p>
      </header>

      <dl className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="flex flex-col-reverse border-l-4 border-primary pl-4"
          >
            <dt className="mt-1 text-sm font-medium text-muted-foreground">
              {fact.label}
            </dt>
            <dd className="text-3xl font-extrabold text-highlight md:text-4xl">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-14">
        <Row
          id="mission-heading"
          title={
            <span className="inline-flex items-center gap-1 tracking-tight underline decoration-primary decoration-3 underline-offset-10">
              <Image
                src="/mission_flag.png"
                alt=""
                width={64}
                height={64}
                className="shrink-0 object-contain"
              />
              Our Mission
            </span>
          }
        >
          <p>
            Our mission is to make exam preparation more approachable and
            accessible for students around the world. We bring together
            student-made notes and subject guides, peer-to-peer help, and
            collaborative study sessions for CAIE and Edexcel IGCSE, O Level,
            and AS/A Level. On our{" "}
            <TextLink href={socials.discord}>Discord server</TextLink>,
            subject-specific channels connect students with verified Subject
            Helpers who can explain difficult topics, share study advice, and
            help learners prepare with confidence.
          </p>
          <p>
            We are completely student-run, and every resource is written by
            other IGCSE and AS/A Level students.{" "}
            <TextLink href={socials.reddit}>r/IGCSE</TextLink> is free and will
            always stay free.
          </p>
        </Row>

        <Row
          id="repository-heading"
          title={
            <span className="inline-flex items-center gap-1 tracking-tight underline decoration-primary decoration-3 underline-offset-10">
              <Image
                src="/book1.png"
                alt=""
                width={64}
                height={64}
                className="shrink-0 object-contain"
              />
              r/IGCSE Resources
            </span>
          }
        >
          <p>
            With our resource repository, we aim to provide free, high-quality resources
            to all students who are taking these examinations who would benefit from them.
            <br/><br/>
            All of our resources are created by alumni students who have volunteerd to create these resources and had them published under r/IGCSE.
            We currently have {publishedResources} resources published, all free
            to read in the{" "}
            <TextLink href="/resources">resource repository</TextLink>.
          </p>
          <p>
            Spotted a mistake in one of our resources? Let us know at{" "}
            <TextLink href="mailto:igcseresources.1@gmail.com">
              igcseresources.1@gmail.com
            </TextLink>
            .
          </p>
        </Row>

        <Row
          id="volunteers-heading"
          title={
            <span className="inline-flex items-center gap-1 tracking-tight underline decoration-primary decoration-3 underline-offset-10">
              <Image
                src="/people.png"
                alt=""
                width={64}
                height={64}
                className="shrink-0 object-contain"
              />
              Our Volunteers
            </span>
          }
        >
          <p>
            Our Subject Helpers support students in subject-specific channels
            on Discord. They answer questions, explain difficult topics, and
            host study sessions to help students prepare for their exams.
          </p>
          <p>
            Resource Creators are students and alumni who have studied for or
            sat the relevant exams. They volunteer to create and share notes,
            guides, and other study materials, which are reviewed by staff and
            Subject Helpers before being added to our free resource repository.
          </p>
          <p>
            Other volunteers help keep the community welcoming and running
            smoothly by moderating our Discord and Reddit spaces, coordinating
            community work, and building and maintaining our website and bots.
            Every role helps make r/IGCSE a more useful place for students.
          </p>
        </Row>

        <section aria-labelledby="story-heading">
          <Separator />
          <div className="flex flex-col items-center gap-6 py-10 md:grid-cols-[minmax(0,280px)_1fr] md:gap-12">
            <h2
              id="story-heading"
              className="text-4xl font-bold tracking-tight underline decoration-primary decoration-3 underline-offset-10"
            >
              Our Story
            </h2>
            <div className="w-full max-w-2xl">
              <Timeline events={timeline} />
            </div>
          </div>
        </section>
        <Separator />
      </div>

      <section
        aria-labelledby="involved-heading"
        className="mt-16 flex flex-col items-center gap-6 py-6 text-center"
      >
        <div className="max-w-xl">
          <h2
            id="involved-heading"
            className="text-2xl font-bold tracking-tight"
          >
            Get involved
          </h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Write a resource, help other students or join the team. Everything
            here is made by volunteers like you.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/resources"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "font-bold",
            )}
          >
            <BooksIcon weight="fill" aria-hidden="true" />
            Browse resources
          </Link>
          <Link
            href="/opportunities"
            className={cn(buttonVariants({ size: "lg" }), "font-bold")}
          >
            See opportunities
            <ArrowRightIcon aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
