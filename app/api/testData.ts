import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { PerformanceData, Training } from "@/types/dto/PerformanceData";
import {
  ChildProfile,
  ParentProfile,
  Role,
  TrainerProfile,
} from "@/types/dto/UserData";
import { Club } from "@/types/dto/Club";
import { TrainingGoal } from "@/types/dto/TrainingGoal";

export const fakeTrainer: TrainerProfile = {
  userId: 1,
  trainerId: 1,
  clubId: 1,
  role: Role.trainer,
  displayName: "Rolanda Hooch",
  loginName: "Rolanda20",
  profileImg: "/patrick.png",
  password: "password",
};

export const fakeClub: Club = {
  id: 1,
  name: "Gießener Schwimmverein",
  email: "schwimmverein.gießen@gmail.com",
  phone: "0171 9977489",
};

export const fakeTrainingGroup1: TrainingGroup = {
  id: 1,
  name: "Kinder 9-12 Jahre - Fortgeschritten",
  trainer: fakeTrainer,
  club: fakeClub,
  weekDay: "Dienstag",
  trainingStart: "17:00",
  trainingEnd: "18:30",
  checkList: ["Badeanzug/Badehose", "Badekappe", "Handtuch", "Schwimmbrille"],
};

export const fakeTrainingGroup2: TrainingGroup = {
  id: 2,
  name: "Kinder 6-8 Jahre - Anfänger",
  trainer: fakeTrainer,
  club: fakeClub,
  weekDay: "Montag",
  trainingStart: "16:00",
  trainingEnd: "17:30",
  checkList: ["Badeanzug/Badehose", "Badekappe", "Handtuch", "Schwimmbrille"],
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
    group: fakeTrainingGroup1,
    date: "24.02.2026",
  },
  {
    id: 2,
    group: fakeTrainingGroup1,
    date: "25.02.2026",
  },
];

export const fakeTrainings2: Training[] = [
  {
    id: 1,
    group: fakeTrainingGroup2,
    date: "24.02.2026",
  },
  {
    id: 2,
    group: fakeTrainingGroup2,
    date: "25.02.2026",
  },
];

export const fakePerformances1: PerformanceData[] = [
  {
    id: 1,
    childId: 1,
    training: fakeTrainings1[0],
    competition: undefined,
    swimStyle: "Kraulschwimmen",
    distanceM: "50m",
    timeMS: "30s",
    feedback: "Sehr motiviert, Technik beim Kraulen verbessert.",
  },
  {
    id: 2,
    childId: 1,
    training: fakeTrainings1[1],
    competition: undefined,
    swimStyle: "Brustschwimmen",
    distanceM: "200m",
    timeMS: "15min",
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
    distanceM: "25m",
    timeMS: "30s",
    feedback: "Sehr motiviert, Technik beim Kraulen noch ausbaufähig.",
  },
  {
    id: 4,
    childId: 2,
    training: fakeTrainings2[1],
    competition: undefined,
    swimStyle: "Brustschwimmen",
    distanceM: "100m",
    timeMS: "15min",
    feedback: "Gut an Ausdauer gearbeitet, Brustschwimmen noch etwas langsam.",
  },
];

export const fakeChild1: ChildProfile = {
  userId: 2,
  childId: 1,
  role: Role.child,
  displayName: "Ron Weasley",
  loginName: "Ron4",
  password: "password",
  profileImg: "/patrick.png",
  clubId: 1,
  groups: [fakeTrainingGroup1, fakeTrainingGroup2],
  trainingData: fakePerformances1,
  competitionData: [],
  trainingGoals: fakeTrainingGoals1,
};

export const fakeChild2: ChildProfile = {
  userId: 3,
  childId: 2,
  role: Role.child,
  displayName: "Ginny Weasley",
  loginName: "Ginny",
  password: "password",
  profileImg: "/patrick.png",
  clubId: 1,
  groups: [fakeTrainingGroup2],
  trainingData: fakePerformances2,
  competitionData: [],
  trainingGoals: fakeTrainingGoals2,
};

export const fakeParentProfile: ParentProfile = {
  userId: 4,
  parentId: 1,
  role: Role.parent,
  displayName: "Arthur Weasley",
  loginName: "Arthur3",
  password: "password",
  profileImg: "/patrick.png",
  children: [fakeChild1, fakeChild2],
};
