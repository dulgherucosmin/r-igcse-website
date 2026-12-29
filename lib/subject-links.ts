import type { Board } from "@/lib/drive";
import type { AssessmentTrack } from "@/lib/subject-assessments";

export type SubjectLinkType = "websites" | "flashcards" | "youtube";

export interface SubjectLink {
  type: SubjectLinkType;
  label: string;
  url: string;
  description?: string;
}

export interface SubjectLinks {
  links?: SubjectLink[];
}

export function getSubjectId(
  board: Board,
  track: AssessmentTrack,
  code: string,
) {
  return `${board}-${track}-${code}`.toUpperCase().replaceAll(" ", "-");
}

function typedLinks(
  type: SubjectLinkType,
  links: [label: string, url: string][],
): SubjectLink[] {
  return links.map(([label, url]) => ({ type, label, url }));
}

export const GLOBAL_LINKS = typedLinks("websites", [
  ["Save My Exams", "https://www.savemyexams.com/"],
  ["Physics & Maths Tutor", "https://www.physicsandmathstutor.com/"],
]);

const englishSecondLanguageLinks = typedLinks("youtube", [
  ["ESLeschool", "https://www.youtube.com/c/ESLeschool"],
]);

export const SUBJECT_LINKS: Record<string, SubjectLinks> = {
  "CAIE-IGCSE-0654": {
    links: [
      ...typedLinks("youtube", [
        [
          "Combined/Coordinated Sciences revision video",
          "https://youtu.be/sWzDmPQdI6E",
        ],
      ]),
      ...typedLinks("websites", [
        [
          "IGCSE Combined Science",
          "https://igcsecombinedscience.wordpress.com/",
        ],
        [
          "Mr Cartlidge's IGCSE Sciences",
          "https://mrcartlidge.edublogs.org/igcse-sciences/",
        ],
      ]),
    ],
  },
  "CAIE-IGCSE-0680": {
    links: typedLinks("flashcards", [
      [
        "Environmental Management Quizlet folder",
        "https://quizlet.com/aroobaamirr/folders/em?i=2sw03s&x=1xqY",
      ],
    ]),
  },
  "CAIE-IGCSE-0413": {
    links: typedLinks("youtube", [
      [
        "Physical Education YouTube channel",
        "https://www.youtube.com/channel/UCPRPeaEhBc0k72Dp_2JRFHg",
      ],
    ]),
  },
  "CAIE-IGCSE-0493": {
    links: typedLinks("websites", [
      [
        "Islamiyat Past Papers and Notes",
        "https://sites.google.com/site/islamiyatpastpapers/igcse-islamiyat-notes-and-resources-1",
      ],
      ["Islamiyat for Us", "https://islamiyatforus.wordpress.com/"],
      ["IGCSE Islamiyat", "https://igcseislamiyat.blogspot.com/"],
      [
        "IGCSE Islamiyat notes",
        "https://www.notion.so/IGCSE-Islamiyat-58127d552eb64a1d9d4ff1ec29a21b6e",
      ],
    ]),
  },
  "CAIE-IGCSE-0495": {
    links: typedLinks("websites", [
      [
        "Sociology notes",
        "https://backnotes.weebly.com/sociology-0495.html",
      ],
      ["Revise Sociology", "https://revisesociology.com/"],
    ]),
  },
  "CAIE-IGCSE-0266": {
    links: typedLinks("websites", [
      [
        "Tuxford Psychology",
        "https://tuxfordpsychology91.wordpress.com/",
      ],
      [
        "Psychology revision resources",
        "https://drive.google.com/drive/folders/1JiLXrJZEj0Zfd9EA5qaryGrVx2TR_D7k",
      ],
    ]),
  },
  "CAIE-IGCSE-0417": {
    links: [
      ...typedLinks("websites", [
        ["ICT Lounge", "https://ictlounge.com/"],
        [
          "Mr Lawson's IGCSE ICT",
          "https://mrlawsonsclassroom.weebly.com/igcse-ict.html",
        ],
      ]),
      ...typedLinks("youtube", [
        [
          "ICT YouTube channel 1",
          "https://www.youtube.com/channel/UCKA7HMB3XnOcWFQHdyh2vng",
        ],
        [
          "ICT YouTube channel 2",
          "https://www.youtube.com/channel/UC1ZyFKcVjVKDCmtK_8YIc_A",
        ],
        ["CODE ROOM", "https://www.youtube.com/@CODE_ROOM/videos"],
      ]),
    ],
  },
  "CAIE-IGCSE-0610": {
    links: [
      ...typedLinks("flashcards", [
        ["Anki shared deck", "https://ankiweb.net/shared/info/1370787855"],
        [
          "Quizlet Biology folder",
          "https://quizlet.com/user/zi_xuen/folders/biology?x=1xqU&i=2wl7ns",
        ],
      ]),
      ...typedLinks("youtube", [
        [
          "Science with Hazel",
          "https://www.youtube.com/watch?v=ThfGvCShY6w&feature=youtu.be",
        ],
        [
          "Biology with Zhan Xuan",
          "https://www.youtube.com/channel/UC8J8N1zdAYAsI_dtJXiflVQ",
        ],
      ]),
    ],
  },
  "CAIE-IGCSE-0620": {
    links: [
      ...typedLinks("flashcards", [
        [
          "Quizlet Chemistry set",
          "https://quizlet.com/_bbx8u3?x=1jqt&i=3j7aqz",
        ],
        [
          "Save All Chemistry deck",
          "https://saveall.ai/decks/59629?p=zuFA-BH6f40&t=1&tag=res",
        ],
      ]),
      ...typedLinks("websites", [
        [
          "Chemistry Extended notes",
          "https://soumyaapandey.wordpress.com/chemistry-extended-0620/",
        ],
      ]),
    ],
  },
  "CAIE-IGCSE-0625": {
    links: [
      ...typedLinks("flashcards", [
        [
          "Quizlet Physics folder",
          "https://quizlet.com/zi_xuen/folders/physics?x=1xqU&i=2wl7ns",
        ],
        ["Quizlet Physics set", "https://quizlet.com/_bc0be1?x=1jqt&i=3j7aqz"],
        [
          "Quizlet IGCSE Physics folder",
          "https://quizlet.com/KvanhEeson/folders/igcse-physics?x=1xqt&i=36ycsq",
        ],
        [
          "Save All Physics deck",
          "https://saveall.ai/decks/59700?p=OubdR4UPsHI&t=1&tag=res",
        ],
      ]),
      ...typedLinks("websites", [
        [
          "Physics Extended notes",
          "https://soumyaapandey.wordpress.com/physics-extended-0625/",
        ],
      ]),
      ...typedLinks("youtube", [
        [
          "Physics for Everybody",
          "https://www.youtube.com/@physics.for.everybody",
        ],
        ["Science With Hazel", "https://youtu.be/XEQfd53H4oA"],
        [
          "FuseSchool",
          "https://www.youtube.com/playlist?list=PLW0gavSzhMlTWm6Sr5uN2Uv5TXHiZUq8b",
        ],
      ]),
    ],
  },
  "CAIE-IGCSE-0580": {
    links: [
      ...typedLinks("websites", [
        [
          "IGCSE Maths formula sheet guide",
          "https://igcsegcsemaths.com/blog/igcse-maths-formula-sheet-guide",
        ],
        [
          "Edexcel IGCSE Maths past papers",
          "https://igcsegcsemaths.com/past-papers/edexcel-4ma1",
        ],
        ["Mr Mann Maths", "https://mrmannmaths.wordpress.com/"],
      ]),
      ...typedLinks("youtube", [
        ["Bow Tie Teacher", "https://www.youtube.com/c/BowTieTeacher/videos"],
        [
          "Science And Math",
          "https://www.youtube.com/channel/UCOmJSEfZeWowYjQH11jlC9A",
        ],
        ["Corbettmaths", "https://www.youtube.com/c/corbettmaths/videos"],
      ]),
    ],
  },
  "CAIE-IGCSE-0606": {
    links: [
      ...typedLinks("websites", [
        [
          "Alvin Academy topical past papers",
          "https://alvinacademy.com/igcse/0606-additional-mathematics-past-year-papers/0606-past-year-by-topics/",
        ],
        ["Desmos calculator", "https://www.desmos.com/calculator/eebg4yojnn"],
      ]),
      ...typedLinks("youtube", [
        [
          "Msia Free Education",
          "https://www.youtube.com/user/MsiaFreeEducation",
        ],
        [
          "Thomas Davis",
          "https://www.youtube.com/playlist?list=PL1UnQ8WsLG10zNSLb3V2J5_HEniUgcl3S",
        ],
      ]),
    ],
  },
  "CAIE-IGCSE-0455": {
    links: [
      ...typedLinks("websites", [
        [
          "IGCSE Economics past papers",
          "https://www.igcseeconomics.co.uk/categorised-past-papers.html",
        ],
      ]),
      ...typedLinks("flashcards", [
        [
          "Sanjana Sindiri Quizlet folders",
          "https://quizlet.com/Sanjana_Sindiri/folders",
        ],
      ]),
      ...typedLinks("youtube", [
        [
          "Edex World",
          "https://www.youtube.com/channel/UC9PJT2TggkhAufvJEVW15Yw",
        ],
      ]),
    ],
  },
  "CAIE-IGCSE-0470": {
    links: [
      ...typedLinks("websites", [
        [
          "A History Teacher Shares",
          "https://ahistoryteachershares.wordpress.com/cie-igcse-history/",
        ],
        ["Mr Allsop History", "https://www.mrallsophistory.com/"],
        [
          "History notes",
          "https://chlorynibgeo.wixsite.com/notes/igcse-history",
        ],
      ]),
      ...typedLinks("youtube", [
        [
          "The Armchair Historian",
          "https://www.youtube.com/c/TheArmchairHistorian/videos",
        ],
      ]),
    ],
  },
  "CAIE-IGCSE-0460": {
    links: [
      ...typedLinks("websites", [
        [
          "IGCSE Geography revision materials",
          "https://igcsegeography.wordpress.com/revision-materials/",
        ],
        [
          "Geography case studies",
          "https://www.slideshare.net/TomWeston1/case-studies-20397122",
        ],
        [
          "KIS IGCSE Geography",
          "https://kisigcsegeography.wordpress.com/maps-and-other-geographical-skills/",
        ],
      ]),
      ...typedLinks("youtube", [
        [
          "Adedayo Lawal",
          "https://www.youtube.com/channel/UCVb6hhIEvxDAWp22EPAroqQ/videos",
        ],
      ]),
    ],
  },
  "CAIE-IGCSE-0457": {
    links: typedLinks("websites", [
      [
        "Global Perspectives resources",
        "https://drive.google.com/drive/folders/13lFYBirPCPsDyO6EuvI3TqqpwHzvYYuQ?usp=sharing",
      ],
      [
        "Cambridge International Learning",
        "https://learning.cambridgeinternational.org/simplesaml/module.php/core/loginuserpass.php?AuthState=_13515141850302036efe9162bc7ca02f6e597e8a69%3Ahttps%3A%2F%2Flearning.cambridgeinternational.org%26RelayState%3D%252F%26cookieTime%3D1640529941",
      ],
    ]),
  },
  "CAIE-IGCSE-0478": {
    links: [
      ...typedLinks("websites", [
        [
          "Computer Science programming resources",
          "https://www.reddit.com/r/igcse/comments/o7mzuu/caie_computer_science_resources_for_programming/",
        ],
      ]),
      ...typedLinks("flashcards", [
        [
          "Fadeeee Quizlet sets",
          "https://quizlet.com/Fadeeee/folders/igcse-computer-science/sets",
        ],
        [
          "Quizlet Computer Science folder",
          "https://quizlet.com/zi_xuen/folders/computer-science?x=1xqU&i=2wl7ns",
        ],
      ]),
      ...typedLinks("youtube", [
        [
          "Raheel Ajani",
          "https://www.youtube.com/channel/UC7mcuyN7CoNHp-ORDL4MYvA",
        ],
        [
          "Computing Knowledge",
          "https://www.youtube.com/channel/UCv3shFwrf8Nu3sOUbBcRuLw",
        ],
      ]),
    ],
  },
  "CAIE-IGCSE-0471": {
    links: typedLinks("websites", [
      [
        "IGCSE Travel and Tourism",
        "http://enderoth.com/Pages/iGCSE%20Travel%20and%20Tourism.html",
      ],
    ]),
  },
  "CAIE-IGCSE-0450": {
    links: [
      ...typedLinks("websites", [
        [
          "IGCSE Business past papers",
          "https://www.igcsebusiness.co.uk/categorised-past-papers.html",
        ],
        ["IGBizness", "https://igbizness.weebly.com/"],
        [
          "Business Studies resources",
          "https://drive.google.com/file/d/1wvQjmYHFvrGs8sAxuy0zuIfOJr6UMtT4/view?usp=sharing",
        ],
      ]),
      ...typedLinks("flashcards", [
        [
          "IGCSE Business Studies Quizlet folder",
          "https://quizlet.com/Fadekemi_odu-onikosi/folders/business-studies-igcse?x=1xqt&i=3nooh5",
        ],
      ]),
      ...typedLinks("youtube", [
        [
          "Cambridge Essentials",
          "https://www.youtube.com/channel/UCBghNFKu4_j9YpHg4o-TQOg",
        ],
        ["Mazin Nasr", "https://www.youtube.com/user/mazinnasr"],
      ]),
    ],
  },
  "CAIE-IGCSE-0452": {
    links: [
      ...typedLinks("websites", [
        [
          "IGCSE Accounts past papers",
          "https://www.igcseaccounts.com/categorised-past-papers.html",
        ],
      ]),
      ...typedLinks("youtube", [
        ["EdexWorld", "https://youtube.com/c/EdexWorld"],
      ]),
    ],
  },
  "CAIE-IGCSE-0500": {
    links: [
      ...typedLinks("websites", [
        [
          "IGCSE First Language English",
          "https://igcse1english.wordpress.com/",
        ],
      ]),
      ...typedLinks("youtube", [
        ["iGCSE Success", "https://www.youtube.com/c/iGCSESuccess"],
        ["Taughtly", "https://www.youtube.com/@Taughtly/videos"],
      ]),
    ],
  },
  "CAIE-IGCSE-0549": {
    links: [
      ...typedLinks("websites", [
        ["Hindi Ki Duniya", "https://www.hindikiduniya.com/amp/"],
        ["Hindi Nibandh", "https://hindinibandh.com/"],
        ["Webdunia Hindi", "https://hindi.webdunia.com/"],
        ["Hindi muhavare", "https://www.ncertbooks.guru/hindi-muhavare/"],
      ]),
      ...typedLinks("flashcards", [
        [
          "Anki Hindi shared deck",
          "https://ankiweb.net/shared/info/1653518232",
        ],
      ]),
    ],
  },
  "CAIE-IGCSE-0520": {
    links: [
      ...typedLinks("websites", [
        ["WordReference French", "https://www.wordreference.com/"],
        ["Lawless French", "https://www.lawlessfrench.com/"],
        ["French study Padlet", "https://padlet.com/mitchelljpm/6qb5128c95d5"],
        [
          "French si clauses and conditionals",
          "https://www.lawlessfrench.com/grammar/si-clauses-conditionals/",
        ],
      ]),
      ...typedLinks("flashcards", [
        [
          "Sanjana Sindiri French Quizlet folders",
          "https://quizlet.com/Sanjana_Sindiri/folders",
        ],
        [
          "French IGCSE Memory course",
          "https://www.memory.com/courses/dashboard/french-igcse-174w/English/French",
        ],
      ]),
    ],
  },
  "CAIE-IGCSE-0475": {
    links: typedLinks("websites", [
      [
        "The Crucible study resources",
        "http://mrhoyesibwebsite.com/Drama%20Texts/The%20Crucible/crucible_main.htm",
      ],
    ]),
  },
  "CAIE-IGCSE-0510": {
    links: englishSecondLanguageLinks,
  },
  "CAIE-IGCSE-0511": {
    links: englishSecondLanguageLinks,
  },
  "CAIE-IGCSE-0544": {
    links: typedLinks("youtube", [
      [
        "Hana Arabic YouTube channel",
        "https://www.youtube.com/user/hana922006/featured",
      ],
      ["Mr Omar Al Sayed", "https://youtube.com/@mromaralsayedabdelraoof9949"],
    ]),
  },
  "CAIE-IGCSE-0509": {
    links: typedLinks("websites", [
      [
        "Mandarin Chinese resources",
        "https://2kiuworkshop.wixsite.com/home/blank-2",
      ],
    ]),
  },
  "CAIE-IGCSE-0546": {
    links: [
      ...typedLinks("websites", [
        [
          "IGCSE Malay resources",
          "https://drive.google.com/drive/folders/1Dq1gIrPs7Fh7tIZTUpaS5H83WVl4dJp3?usp=sharing",
        ],
      ]),
      ...typedLinks("youtube", [
        [
          "I Wanna Learn Malay",
          "https://www.youtube.com/channel/UCO5B3vQDQcQNCcHv2UbZV0Q",
        ],
        [
          "Sierra Lisse",
          "https://www.youtube.com/channel/UCS4bgrp3KfdEeBQAbkiCTqA",
        ],
      ]),
    ],
  },
  "CAIE-AS-&-A-LEVEL-9701": {
    links: typedLinks("websites", [
      ["Chemguide", "https://www.chemguide.co.uk/"],
    ]),
  },
  "CAIE-AS-&-A-LEVEL-9709": {
    links: typedLinks("youtube", [
      [
        "Thomas Davis",
        "https://www.youtube.com/playlist?list=PL1UnQ8WsLG10zNSLb3V2J5_HEniUgcl3S",
      ],
    ]),
  },
  "CAIE-AS-&-A-LEVEL-9618": {
    links: typedLinks("websites", [
      [
        "Computer Science programming resources",
        "https://www.reddit.com/r/igcse/comments/o7mzuu/caie_computer_science_resources_for_programming/",
      ],
      [
        "A Level Computer Science resources",
        "https://drive.google.com/drive/folders/1V6i5zdZFuug9Dyo6j4eYox74KdH9az9A?usp=sharing",
      ],
    ]),
  },
};
