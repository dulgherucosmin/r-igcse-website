import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Discord } from "@/components/ui/svgs/discord";
import { socials } from "@/data/footer";
import { type TeamMember, teamCategories, websiteTesters } from "@/data/team";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata("/team");

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const initials =
    parts.length > 1 ? [parts[0], parts[parts.length - 1]] : [parts[0]];
  return initials
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();
}

function MemberAvatar({
  member,
  className,
}: {
  member: TeamMember;
  className?: string;
}) {
  return (
    <Avatar data-ai-ignore className={cn("ring-1 ring-border motion-safe:hover:animate-[avatar-float_1400ms_ease-in-out_infinite]", className)}>
      <AvatarImage
        src={member.avatar}
        alt=""
        loading="lazy"
        decoding="async"
      />
      <AvatarFallback className="bg-secondary font-bold text-foreground">
        {getInitials(member.name)}
      </AvatarFallback>
    </Avatar>
  );
}

const volunteerCount = teamCategories.reduce(
  (total, category) =>
    total +
    category.roles.reduce(
      (categoryTotal, role) => categoryTotal + role.members.length,
      0,
    ),
  websiteTesters.length,
);

export default function Team() {
  return (
    <main className="page-container pt-12 pb-24 md:pt-20">
      <header className="max-w-3xl">
        <h1 className="text-4xl leading-tight font-black tracking-tight md:text-6xl">
          The people behind r/IGCSE
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          r/IGCSE is run entirely by student volunteers who moderate the
          community, build the website and bots, and write the resources you
          study from. Our website testers and feedback crew also help us improve
          the site.
        </p>
        <div
          className="mt-6 flex flex-wrap gap-2"
          data-ai-content={`${volunteerCount} volunteers across ${teamCategories.length} staff categories.`}
        >
          <Badge variant="secondary" className="text-sm">
            {volunteerCount} volunteers
          </Badge>
          <Badge variant="secondary" className="text-sm">
            {teamCategories.length} staff categories
          </Badge>
        </div>
      </header>

      <div className="mt-14 space-y-14">
        {teamCategories.map((category) => {
          const categoryId = `${category.category.toLowerCase().replaceAll(" ", "-")}-heading`;
          const roles =
            category.category === "Community Team"
              ? [
                  {
                    role: category.category,
                    members: category.roles.flatMap((role) => role.members),
                  },
                ]
              : category.roles;

          return (
            <section key={category.category} aria-labelledby={categoryId}>
              <h2
                id={categoryId}
                className="mb-2 text-center text-3xl font-bold tracking-tight"
              >
                {category.category}
              </h2>
              <h3
                className="mb-12 text-center text-xl text-muted-foreground tracking-tight"
              >
                {category.description}
              </h3>
              <div className="space-y-8">
                {roles.map((role) => {
                  const roleId = `${categoryId}-${role.role.toLowerCase().replaceAll(" ", "-")}`;
                  const membersClassName =
                    role.role === "Community Lead"
                      ? "flex flex-wrap justify-center gap-6"
                      : "grid grid-cols-2 justify-items-center gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-5";

                  return (
                    <section
                      key={role.role}
                      aria-labelledby={roleId}
                      className="space-y-5"
                    >
                      {role.members.length > 0 ? (
                        <ul className={membersClassName}>
                          {role.members.map((member) => (
                            <li
                              key={member.name}
                              className="flex w-full max-w-56 flex-col items-center gap-2 text-center"
                            >
                              <MemberAvatar
                                member={member}
                                className={
                                  role.role === "Community Lead"
                                    ? "size-20 text-2xl ring-2 ring-primary sm:size-24"
                                    : "size-20 sm:size-24"
                                }
                              />
                              <span className="w-full truncate font-semibold">
                                {member.name}
                              </span>
                              <span className="text-sm text-muted-foreground">
                                {member.title}
                              </span>
                              {member.joined && (
                                <span className="text-xs text-muted-foreground">
                                  {member.joined} - Present
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-center text-sm text-muted-foreground">
                          Members will be added soon.
                        </p>
                      )}
                    </section>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <section
        aria-labelledby="testers-heading"
        className="mt-16 border-t pt-10"
      >
        <h2 id="testers-heading" className="text-2xl font-bold tracking-tight">
          r/IGCSE Website Testers/Feedback Crew
        </h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
          They test the website and share feedback to help us make it better.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {websiteTesters.map((name) => (
            <li
              key={name}
              className="rounded-full border px-3 py-1.5 text-sm font-medium"
            >
              {name}
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="join-heading"
        className="mt-16 flex flex-col items-center gap-6 py-6 text-center"
      >
        <div className="max-w-xl">
          <h2 id="join-heading" className="text-2xl font-bold tracking-tight">
            Want to help?
          </h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            We're always looking for helpers, moderators, developers and
            resource writers.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/opportunities"
            className={cn(buttonVariants({ size: "lg" }), "font-bold")}
          >
            See opportunities
            <ArrowRightIcon aria-hidden="true" />
          </Link>
          <a
            href={socials.discord}
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "font-bold",
            )}
          >
            <Discord aria-hidden="true" className="size-4" />
            Ask on Discord
          </a>
        </div>
      </section>
    </main>
  );
}
