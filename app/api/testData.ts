import {TrainingGroup} from "@/types/dto/TrainingGroup";
import {PerformanceData, Training} from "@/types/dto/PerformanceData";
import {ChildProfile, ParentProfile, Role, TrainerProfile} from "@/types/dto/UserData";
import {Club} from "@/types/dto/Club";
import {TrainingGoal} from "@/types/dto/TrainingGoal";

export const fakeTrainer: TrainerProfile = {
    userId: 1,
    trainerId: 1,
    clubId: 1,
    role: Role.trainer,
    firstname: "Rolanda",
    lastname: "Hooch",
    email: "rolanda.hooch@gmail.com",
    profileImg: "/patrick.png",
    password: "password"
};

export const fakeClub: Club = {
    id: 1,
    name: "Gießener Schwimmverein",
    address: "Krofdorfer Str. 21, 35398 Gießen",
    email: "schwimmverein.gießen@gmail.com",
    phone: "0171 9977489"
}

export const fakeTrainingGroup1: TrainingGroup = {
    id: 1,
    name: "Kinder 9-12 Jahre - Fortgeschritten",
    trainer: fakeTrainer,
    club: fakeClub,
    day: "Dienstag",
    trainingStart: "17:00",
    trainingEnd: "18:30",
    checkList: ["Badeanzug/Badehose", "Badekappe", "Handtuch", "Schwimmbrille"]
}

export const fakeTrainingGroup2: TrainingGroup = {
    id: 2,
    name: "Kinder 6-8 Jahre - Anfänger",
    trainer: fakeTrainer,
    club: fakeClub,
    day: "Montag",
    trainingStart: "16:00",
    trainingEnd: "17:30",
    checkList: ["Badeanzug/Badehose", "Badekappe", "Handtuch", "Schwimmbrille"]
};

export const fakeTrainingGoals1: TrainingGoal[] = [
    {
        id: 1,
        childId: 1,
        text: "50m Kraul in unter 45 Sekunden schwimmen",
        endDate: "20.08.2026",
        done: true
    },
    {
        id: 2,
        childId: 1,
        text: "50m Brust in unter 50 Sekunden schwimmen",
        endDate: "20.08.2026",
        done: false
    },
    {
        id: 3,
        childId: 1,
        text: "Startsprung vom Block stabil ausführen, mindestens 3 von 5 sauber",
        endDate: "20.08.2026",
        done: false
    },
    {
        id: 4,
        childId: 1,
        text: "Ausdauer: kontinuierlich 200m Kraul schwimmen ohne Pause",
        endDate: "20.08.2026",
        done: false
    }
]

export const fakeTrainingGoals2: TrainingGoal[] = [
    {
        id: 5,
        childId: 2,
        text: "25m Brust mit Beinschlag und Armzug ausführen",
        endDate: "20.08.2026",
        done: true
    },
    {
        id: 6,
        childId: 2,
        text: "Startsprung vom Beckenrand sauber ausführen",
        endDate: "20.08.2026",
        done: false
    },
    {
        id: 7,
        childId: 2,
        text: "Koordination bei Beinschlag und Armbewegung verbessern",
        endDate: "20.08.2026",
        done: false
    },
    {
        id: 8,
        childId: 2,
        text: "Handtuch, Schwimmbrille und Badekappe eigenständig mitbringen und anlegen",
        endDate: "20.08.2026",
        done: false
    }
]


export const fakeTrainings1: Training[] = [
    {
        id: 1,
        group: fakeTrainingGroup1,
        date: "24.02.2026"
    },
    {
        id: 2,
        group: fakeTrainingGroup1,
        date: "25.02.2026"
    }
]

export const fakeTrainings2: Training[] = [
    {
        id: 1,
        group: fakeTrainingGroup2,
        date: "24.02.2026"
    },
    {
        id: 2,
        group: fakeTrainingGroup2,
        date: "25.02.2026"
    }
]

export const fakePerformances1: PerformanceData[] = [
    {
        id: 1,
        childId: 1,
        training: fakeTrainings1[0],
        competition: undefined,
        type: "Kraulschwimmen",
        distance: "50m",
        duration: "30s",
        feedback: "Sehr motiviert, Technik beim Kraulen verbessert.",
    },
    {
        id: 2,
        childId: 1,
        training: fakeTrainings1[1],
        competition: undefined,
        type: "Brustschwimmen",
        distance: "200m",
        duration: "15min",
        feedback: "Gut an Ausdauer gearbeitet, Brustschwimmen noch etwas langsam."
    }
]

export const fakePerformances2: PerformanceData[] = [
    {
        id: 3,
        childId: 2,
        training: fakeTrainings2[0],
        competition: undefined,
        type: "Kraulschwimmen",
        distance: "25m",
        duration: "30s",
        feedback: "Sehr motiviert, Technik beim Kraulen noch ausbaufähig.",
    },
    {
        id: 4,
        childId: 2,
        training: fakeTrainings2[1],
        competition: undefined,
        type: "Brustschwimmen",
        distance: "100m",
        duration: "15min",
        feedback: "Gut an Ausdauer gearbeitet, Brustschwimmen noch etwas langsam."
    }
]

export const fakeChild1: ChildProfile = {
    userId: 2,
    childId: 1,
    role: Role.child,
    firstname: "Ron",
    lastname: "Weasley",
    email: "ron.weasley@gmail.com",
    password: "password",
    profileImg: "/patrick.png",
    trainer: fakeTrainer,
    clubId: 1,
    group: fakeTrainingGroup1,
    trainingData: fakePerformances1,
    competitionData: [],
    trainingGoals: fakeTrainingGoals1
}

export const fakeChild2: ChildProfile = {
    userId: 3,
    childId: 2,
    role: Role.child,
    firstname: "Ginny",
    lastname: "Weasley",
    email: "ginny.weasley@gmail.com",
    password: "password",
    profileImg: "/patrick.png",
    trainer: fakeTrainer,
    clubId: 1,
    group: fakeTrainingGroup2,
    trainingData: fakePerformances2,
    competitionData: [],
    trainingGoals: fakeTrainingGoals2
}

export const fakeParentProfile: ParentProfile = {
    userId: 4,
    parentId: 1,
    role: Role.parent,
    firstname: "Arthur",
    lastname: "Weasley",
    email: "arthur.weasley@gmail.com",
    password: "password",
    profileImg: "/patrick.png",
    children: [fakeChild1, fakeChild2]
};