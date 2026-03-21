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
  club_id: 1,
  name: "Gießener Schwimmverein",
  email: "schwimmverein.gießen@gmail.com",
  phone: "0171 9977489",
};

export const fakeTrainer: TrainerProfile = {
  userId: 1,
  club: fakeClub,
  role: Role.trainer,
  groups: [],
  display_name: "Rolanda Hooch",
  login_name: "Rolanda20",
  image_path: "/patrick.png",
};

const fakeChecklist: CheckList = {
  check_list_id: 1,
  group_id: 1,
  name: "Nicht vergessen",
  elements: [
    { id: 1, check_list_element_id: 1, text: "Badeanzug/Badehose" },
    { id: 2, check_list_element_id: 2, text: "Badekappe" },
    { id: 3, check_list_element_id: 3, text: "Handtuch" },
    { id: 4, check_list_element_id: 4, text: "Schwimmbrille" },
  ],
};

const fakeChecklist2: CheckList = {
  check_list_id: 2,
  group_id: 1,
  name: "Trainingsregeln",
  elements: [
    {
      id: 5,
      check_list_element_id: 5,
      text: "Pünktlich am Beckenrand erscheinen",
    },
    { id: 6, check_list_element_id: 6, text: "Auf den Trainer hören" },
    { id: 7, check_list_element_id: 7, text: "Keine Handys am Beckenrand" },
    { id: 8, check_list_element_id: 8, text: "Duschen vor dem Einstieg" },
  ],
};

export const fakeTrainingGroup1: TrainingGroup = {
  group_id: 1,
  name: "Kinder 9-12 Jahre - Fortgeschritten",
  trainer: fakeTrainer.display_name,
  times: "Dienstag, 17:00 Uhr - 18:30 Uhr",
  check_list: [fakeChecklist, fakeChecklist2],
  members: [],
};

export const fakeTrainingGroup2: TrainingGroup = {
  group_id: 2,
  name: "Kinder 6-8 Jahre - Anfänger",
  trainer: fakeTrainer.display_name,
  times: "Montag, 16:00 Uhr - 17:30 Uhr",
  check_list: [fakeChecklist],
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
  {
    id: 1,
    group_name: fakeTrainingGroup1.name,
    times: "24.02.2026",
  },
  {
    id: 2,
    group_name: fakeTrainingGroup1.name,
    times: "25.02.2026",
  },
];

export const fakeTrainings2: Training[] = [
  {
    id: 1,
    group_name: fakeTrainingGroup2.name,
    times: "24.02.2026",
  },
  {
    id: 2,
    group_name: fakeTrainingGroup2.name,
    times: "25.02.2026",
  },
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
  display_name: "Ron Weasley",
  login_name: "Ron4",
  image_path: "/patrick.png",
  club: fakeClub,
  groups: [fakeTrainingGroup1, fakeTrainingGroup2],
  trainingData: fakePerformances1,
  competitionData: [],
  trainingGoals: fakeTrainingGoals1,
};

export const fakeChild2: ChildProfile = {
  userId: 3,
  role: Role.child,
  display_name: "Ginny Weasley",
  login_name: "Ginny",
  image_path: "/patrick.png",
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
  display_name: "Arthur Weasley",
  login_name: "Arthur3",
  image_path: "/patrick.png",
  children: [fakeChild1, fakeChild2],
};

fakeTrainingGroup1.members = [fakeChild1];
fakeTrainingGroup2.members = [fakeChild1, fakeChild2];

fakeTrainer.groups = [fakeTrainingGroup1, fakeTrainingGroup2];
