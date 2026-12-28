export type TeamMember = {
  name: string;
  title: string;
  joined?: string;
  avatar?: string;
};

type TeamRole = {
  role: string;
  members: TeamMember[];
};

type TeamCategory = {
  category: string;
  description: string;
  roles: TeamRole[];
};

export const teamCategories: TeamCategory[] = [
  {
    category: "Management",
    description: "The management team focuses on general administrative work, handling partnership requests, marketing, and executive decisions across the entire community.",
    roles: [
      {
        role: "Community Lead",
        members: [
          {
            name: "c_osmo",
            title: "Community Lead, Software Engineer",
            joined: "2023",
            avatar:
              "https://cdn.discordapp.com/guilds/1356021111002759339/users/455971566199767040/avatars/7f4171c8f289595eb5f6e14676115fce.webp?size=128",
          },
        ],
      },
      {
        role: "Administrator",
        members: [
          { name: "chuuceae", title: "Administrator", joined: "2024", avatar: "https://cdn.discordapp.com/guilds/576460042774118420/users/499968968308555796/avatars/1ece4330c41a4baac5cbae66a0b0c0f5.webp?size=128"},
          {
            name: "moheymun",
            title: "Administrator, Reddit Lead",
            joined: "2024",
            avatar:
              "https://cdn.discordapp.com/avatars/710909578195239032/0bd6b02a0c3185b75e7b732de3948bc2.webp?size=128",
          },
        ],
      },
    ],
  },
  {
    category: "Discord Staff",
    description: "Discord Staff are responsible for keeping the server up and running daily, moderating channels, handling applications, reviewing complaints, and much more",
    roles: [
      {
        role: "Senior Moderator",
        members: [
          { name: "blaze.0655", title: "Sr. Moderator, Events Lead", joined: "2024", avatar: "https://cdn.discordapp.com/avatars/1023432300849016894/db82027b965afb58264d3cb404472536.webp?size=128" },
          { name: "palinsen", title: "Sr. Moderator, Content Lead", joined: "2026", avatar: "https://cdn.discordapp.com/avatars/1346405988701310976/cb10f36bfa58a284813e11d3b98f5c56.webp?size=128" },
          { name: "enyo.potato", title: "Sr. Moderator, Helper Lead", joined: "2024", avatar: "https://cdn.discordapp.com/avatars/577796467037569034/5748e1b50c1043b18a9e7b3509ddecc6.webp?size=128"},
          {
            name: "superdupercementmixer",
            title: "Sr. Moderator, Graphics Lead",
            joined: "2025",
            avatar: "https://cdn.discordapp.com/avatars/988419182427242516/d1b7a003c14f47ec2ca705e22758caa4.webp?size=128"
          },
          { name: "toshibalaptop_", title: "Sr. Moderator, Resources Lead", joined: "2025", avatar: "https://cdn.discordapp.com/avatars/1534123010578190382/7122ee1ca8f8ce60d809b7a02884f849.webp?size=128" },
        ],
      },
      {
        role: "Moderator",
        members: [
          { name: "scripted_mari0", title: "Moderator, Software Engineer", joined: "2024", avatar: "https://cdn.discordapp.com/avatars/844090478197866497/6817654803e0fc648f2f7c33fb6600ef.webp?size=128" },
          { name: "iqat", title: "Moderator, Software Engineer", joined: "2025", avatar: "https://cdn.discordapp.com/avatars/810066850184167426/9900e2c2b69a88d3d9b8f43bf8dc40b2.webp?size=128" },
          { name: "a_.yuko_0", title: "Moderator", joined: "2025", avatar: "https://cdn.discordapp.com/avatars/1122191867786834051/7fd40697a07cc2c7473cbbd5d790afbd.webp?size=128" },
          { name: "beet1ejuic3", title: "Moderator", joined: "2025", avatar: "https://cdn.discordapp.com/avatars/1330131891973656639/f59d6a9e54fb37a08150ff4b44da4f99.webp?size=128" },
          { name: "sohcahtia", title: "Moderator", joined: "2026", avatar: "https://cdn.discordapp.com/avatars/1118207350260633621/241c8e35f2f345f9d7d79de3376e338b.webp?size=128" },
          { name: "crimsonfishjester", title: "Moderator, Events Team", joined: "2026", avatar: "https://cdn.discordapp.com/avatars/946382440593756220/3f656bd7095f55013fb666cb26c0c931.webp?size=128" },
          { name: "mockingbird6411", title: "Moderator", joined: "2026", avatar: "https://cdn.discordapp.com/avatars/734713576547287152/4c7e96e588e397d98a8483d8812fd115.webp?size=128" },
          { name: "royalty_wit", title: "Moderator, Events Team", joined: "2026", avatar: "https://cdn.discordapp.com/avatars/974738893289173052/206f638ccb88d86de1b581f3188f7df0.webp?size=128" },
        ],
      },
    ],
  },
  {
    category: "Reddit Staff",
    description: "Reddit Staff are responsible for maintaining the Reddit page and ensuring a safe space for everyone involved.",
    roles: [
      {
        role: "Reddit Moderator",
        members: [
          { name: "idk.whatoputhere._.", title: "Reddit Moderator", joined: "X" },
          { name: "fireyluvsyou", title: "Reddit Moderator", joined: "X" },
          { name: "._ripple_", title: "Reddit Moderator", joined: "X" },
          { name: "parask38", title: "Reddit Moderator", joined: "X" },
          { name: "definitely_not_advika", title: "Reddit Moderator", joined: "X" },
          { name: "mmariee_.", title: "Reddit Moderator", joined: "X" },
          { name: "aezdek", title: "Reddit Moderator", joined: "X" },
          { name: "josh.lol", title: "Reddit Moderator", joined: "X" },
          { name: "bri.5n", title: "Reddit Moderator", joined: "X" },
          { name: "uniqueosmosis", title: "Reddit Moderator", joined: "X" },
          { name: "boldstudent1313", title: "Reddit Moderator", joined: "X" },
        ],
      },
    ],
  },
  {
    category: "Developers",
    description: "",
    roles: [
      {
        role: "Software Engineer",
        members: [
          { name: "flynn5627", title: "Software Engineer", joined: "2021", avatar: "https://cdn.discordapp.com/avatars/604335693757677588/3d541401192bfa5ee93410ea6ec7dade.webp?size=128" },
          { name: "chiraglol", title: "Software Engineer", joined: "2023", avatar: "https://cdn.discordapp.com/avatars/611165590744203285/c7d8e8875ea744fc42934c4fc8bd6e22.webp?size=128" },
          { name: "dev0ps", title: "Software Engineer", joined: "2025", avatar: "https://cdn.discordapp.com/avatars/750708717216858142/e3b8be427bf867269447662926a0d16d.webp?size=128" },
          { name: "dominikdev", title: "Software Engineer", joined: "2026", avatar: "https://cdn.discordapp.com/avatars/347077478726238228/a_002d3eeb03e3c1141961b9537b8b9858.webp?size=128" },
        ],
      },
    ],
  },
  {
    category: "Community Team",
    description: "",
    roles: [
      {
        role: "Graphics Team",
        members: [
          { name: "elleniette", title: "Graphics Team", joined: "X" },
          { name: "mitskisabandonedchild", title: "Graphics Team", joined: "X" },
          { name: "omz.png", title: "Graphics Team", joined: "X" },
          { name: "babyshark.what", title: "Graphics Team", joined: "X" },
          { name: "blobb.359", title: "Graphics & Content Team", joined: "X" },
        ],
      },
      {
        role: "Content Team",
        members: [
          { name: "edificance", title: "Content Team", joined: "X" },
          { name: "adyanhaider", title: "Content Team", joined: "X" },
        ],
      },
      {
        role: "Events Team",
        members: [
          { name: "artymorcus", title: "Events Team", joined: "X" },
          { name: "ashen_haze38610", title: "Events Team", joined: "X" },
          { name: "h4erin", title: "Events Team", joined: "X" },
          { name: "naha.liel", title: "Events Team", joined: "X" },
          { name: "slobodnousername", title: "Events Team", joined: "X" },
        ],
      },
    ],
  },
];

export const websiteTesters = ["cosmo1", "cosmo2", "cosmo3"];
