import { CheckList, TrainingGroup } from "@/types/dto/TrainingGroup";
import { PerformanceData, Training } from "@/types/dto/PerformanceData";
import {
  ChildProfile,
  ParentProfile,
  Role,
  TrainerProfile,
} from "@/types/dto/UserProfile";
import { Club } from "@/types/dto/Club";
import { TrainingGoal } from "@/types/dto/TrainingGoal";

export const fakeClub: Club = {
  id: 1,
  name: "Gießener Schwimmverein",
  email: "schwimmverein.gießen@gmail.com",
  phone: "0171 9977489",
};

export const fakeTrainer: TrainerProfile = {
  userId: 1,
  club: fakeClub,
  role: Role.trainer,
  groups: [],
  displayName: "Rolanda Hooch",
  loginName: "Rolanda20",
  imagePath: "/patrick.png",
};

const fakeChecklist: CheckList = {
  id: 1,
  groupId: 1,
  name: "Nicht vergessen",
  elements: [
    { id: 1, checkListElementId: 1, text: "Badeanzug/Badehose" },
    { id: 2, checkListElementId: 2, text: "Badekappe" },
    { id: 3, checkListElementId: 3, text: "Handtuch" },
    { id: 4, checkListElementId: 4, text: "Schwimmbrille" },
  ],
};

const fakeChecklist2: CheckList = {
  id: 2,
  groupId: 1,
  name: "Trainingsregeln",
  elements: [
    {
      id: 5,
      checkListElementId: 5,
      text: "Pünktlich am Beckenrand erscheinen",
    },
    { id: 6, checkListElementId: 6, text: "Auf den Trainer hören" },
    { id: 7, checkListElementId: 7, text: "Keine Handys am Beckenrand" },
    { id: 8, checkListElementId: 8, text: "Duschen vor dem Einstieg" },
  ],
};

export const fakeTrainingGroup1: TrainingGroup = {
  id: 1,
  name: "Kinder 9-12 Jahre - Fortgeschritten",
  trainer: fakeTrainer,
  times: "Dienstag, 17:00 Uhr - 18:30 Uhr",
  checkList: [fakeChecklist, fakeChecklist2],
  members: [],
};

export const fakeTrainingGroup2: TrainingGroup = {
  id: 2,
  name: "Kinder 6-8 Jahre - Anfänger",
  trainer: fakeTrainer,
  times: "Montag, 16:00 Uhr - 17:30 Uhr",
  checkList: [fakeChecklist],
  members: [],
};

export const fakeTrainingGoals1: TrainingGoal[] = [
  {
    id: 1,
    childId: 1,
    description: "50m Kraul in unter 45 Sekunden schwimmen",
    endDate: "20.08.2026",
    status: true,
  },
  {
    id: 2,
    childId: 1,
    description: "50m Brust in unter 50 Sekunden schwimmen",
    endDate: "20.08.2026",
    status: false,
  },
  {
    id: 3,
    childId: 1,
    description:
      "Startsprung vom Block stabil ausführen, mindestens 3 von 5 sauber",
    endDate: "20.08.2026",
    status: false,
  },
  {
    id: 4,
    childId: 1,
    description: "Ausdauer: kontinuierlich 200m Kraul schwimmen ohne Pause",
    endDate: "20.08.2026",
    status: false,
  },
];

export const fakeTrainingGoals2: TrainingGoal[] = [
  {
    id: 5,
    childId: 2,
    description: "25m Brust mit Beinschlag und Armzug ausführen",
    endDate: "20.08.2026",
    status: true,
  },
  {
    id: 6,
    childId: 2,
    description: "Startsprung vom Beckenrand sauber ausführen",
    endDate: "20.08.2026",
    status: false,
  },
  {
    id: 7,
    childId: 2,
    description: "Koordination bei Beinschlag und Armbewegung verbessern",
    endDate: "20.08.2026",
    status: false,
  },
  {
    id: 8,
    childId: 2,
    description:
      "Handtuch, Schwimmbrille und Badekappe eigenständig mitbringen und anlegen",
    endDate: "20.08.2026",
    status: false,
  },
];

export const fakeTrainings1: Training[] = [
  { id: 1, group: fakeTrainingGroup1, date: "24.02.2026" },
  { id: 2, group: fakeTrainingGroup1, date: "25.02.2026" },
];

export const fakeTrainings2: Training[] = [
  { id: 1, group: fakeTrainingGroup2, date: "24.02.2026" },
  { id: 2, group: fakeTrainingGroup2, date: "25.02.2026" },
];

export const fakePerformances1: PerformanceData[] = [
  {
    id: 1,
    childId: 1,
    training: fakeTrainings1[0],
    competition: undefined,
    swimStyle: "Kraulschwimmen",
    distanceM: 50,
    timeMS: 30000,
    feedback: "Sehr motiviert, Technik beim Kraulen verbessert.",
  },
  {
    id: 2,
    childId: 1,
    training: fakeTrainings1[1],
    competition: undefined,
    swimStyle: "Brustschwimmen",
    distanceM: 200,
    timeMS: 900000,
    feedback: "Gut an Ausdauer gearbeitet, Brustschwimmen noch etwas langsam.",
  },
];

export const fakePerformances2: PerformanceData[] = [
  {
    id: 3,
    childId: 2,
    training: fakeTrainings2[0],
    competition: undefined,
    swimStyle: "Kraulschwimmen",
    distanceM: 25,
    timeMS: 30000,
    feedback: "Sehr motiviert, Technik beim Kraulen noch ausbaufähig.",
  },
  {
    id: 4,
    childId: 2,
    training: fakeTrainings2[1],
    competition: undefined,
    swimStyle: "Brustschwimmen",
    distanceM: 100,
    timeMS: 900000,
    feedback: "Gut an Ausdauer gearbeitet, Brustschwimmen noch etwas langsam.",
  },
];

export const fakeChild1: ChildProfile = {
  userId: 2,
  role: Role.child,
  displayName: "Ron Weasley",
  loginName: "Ron4",
  imagePath: "/patrick.png",
  club: fakeClub,
  groups: [fakeTrainingGroup1, fakeTrainingGroup2],
  trainingData: fakePerformances1,
  competitionData: [],
  trainingGoals: fakeTrainingGoals1,
};

export const fakeChild2: ChildProfile = {
  userId: 3,
  role: Role.child,
  displayName: "Ginny Weasley",
  loginName: "Ginny",
  imagePath: "/patrick.png",
  club: fakeClub,
  groups: [fakeTrainingGroup2],
  trainingData: fakePerformances2,
  competitionData: [],
  trainingGoals: fakeTrainingGoals2,
};

export const fakeParentProfile: ParentProfile = {
  userId: 4,
  role: Role.parent,
  club: fakeClub,
  displayName: "Arthur Weasley",
  loginName: "Arthur3",
  imagePath: "/patrick.png",
  children: [fakeChild1, fakeChild2],
};

fakeTrainingGroup1.members = [fakeChild1];
fakeTrainingGroup2.members = [fakeChild1, fakeChild2];
fakeTrainer.groups = [fakeTrainingGroup1, fakeTrainingGroup2];

export const fakeVerbandPosts = [
  {
    id: 1,
    title: "Training fällt am 7.3 aus",
    content:
      "Krankheitsbedingt kein Training für alle Gruppen am 7.3.2026!!!! Wir holen es dafür in drei wochen nach.",
    createdBy: fakeTrainer.displayName,
  },
  {
    id: 2,
    title: "Training fällt am 8.3 aus",
    content:
      "Krankheitsbedingt kein Training für alle Gruppen am 8.3.2026!!!! Wir holen es dafür in drei wochen nach.",
    createdBy: fakeTrainer.displayName,
  },
  {
    id: 3,
    title: "Training fällt am 9.3 aus",
    content:
      "Krankheitsbedingt kein Training für alle Gruppen am 9.3.2026!!!! Wir holen es dafür in drei wochen nach.",
    createdBy: fakeTrainer.displayName,
  },
];

export const fakeVereinPosts = [
  {
    id: 4,
    title: "Wer bringt welchen kuchen mit zum abschluss von PM?",
    content: "Ich Bringe russischen zupfkuchen mit was würde ihr mitbringen?",
    createdBy: fakeTrainer.displayName,
    poll: {
      title: "Kuchenwahl",
      multiChoice: false,
      options: [
        { text: "Käsekuchen", votedBy: ["a", "b", "c", "d"] },
        { text: "Apfelkuchen", votedBy: ["e"] },
        { text: "Pflaumenkuchen", votedBy: [] },
      ],
    },
  },
  {
    id: 5,
    title: "Vereinsausflug im Sommer",
    content:
      "Wir planen einen Vereinsausflug im Juli. Wer hat Interesse? Bitte meldet euch bis Ende April.",
    createdBy: fakeTrainer.displayName,
  },
];

export const fakeGruppePosts: Record<
  number,
  { id: number; title: string; content: string; createdBy: string }[]
> = {
  [fakeTrainingGroup1.id]: [
    {
      id: 6,
      title: "Trainingsplan nächste Woche",
      content:
        "Nächste Woche steht Ausdauertraining auf dem Programm. Bitte rechtzeitig erscheinen.",
      createdBy: fakeTrainer.displayName,
    },
  ],
  [fakeTrainingGroup2.id]: [
    {
      id: 7,
      title: "Elternabend",
      content:
        "Am 25.3.2026 findet ein Elternabend statt. Bitte alle Eltern erscheinen.",
      createdBy: fakeTrainer.displayName,
    },
  ],
};

export const fakeReportedPosts = [
  {
    id: 101,
    title: "Unangemessener Beitrag",
    content: "Dieser Beitrag enthält unangemessene Inhalte.",
    createdBy: fakeChild1.displayName,
  },
];

export const loginableFakeUsers = [
  { login: fakeTrainer.loginName, role: fakeTrainer.role },
  { login: fakeParentProfile.loginName, role: fakeParentProfile.role },
  { login: fakeChild1.loginName, role: fakeChild1.role },
  { login: fakeChild2.loginName, role: fakeChild2.role },
] as const;
