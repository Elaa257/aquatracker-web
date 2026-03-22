// "use server" is required here so that process.env.USE_FAKE_API is evaluated
// on the server. Without it, client components would see undefined for this
// env var (Next.js only exposes NEXT_PUBLIC_* vars to the client bundle).
"use server";

import { auth as realAuth } from "./real/auth";
import { groups as realGroups } from "./real/groups";
import { users as realUsers } from "./real/users";
import { clubs as realClubs } from "./real/clubs";
import { performances as realPerformances } from "./real/performances";
import { trainings as realTrainings } from "./real/trainings";
import { competitions as realCompetitions } from "./real/competitions";
import { goals as realGoals } from "./real/goals";
import { checklists as realChecklists } from "./real/checklists";
import { feedbacks as realFeedbacks } from "./real/feedbacks";

import { auth as fakeAuth } from "./fake/auth";
import { groups as fakeGroups } from "./fake/groups";
import { users as fakeUsers } from "./fake/users";
import { clubs as fakeClubs } from "./fake/clubs";
import { performances as fakePerformances } from "./fake/performances";
import { trainings as fakeTrainings } from "./fake/trainings";
import { competitions as fakeCompetitions } from "./fake/competitions";
import { goals as fakeGoals } from "./fake/goals";
import { checklists as fakeChecklists } from "./fake/checklists";
import { feedbacks as fakeFeedbacks } from "./fake/feedbacks";

const useFake = process.env.USE_FAKE_API === "true";

export const api = {
  auth: useFake ? fakeAuth : realAuth,
  groups: useFake ? fakeGroups : realGroups,
  users: useFake ? fakeUsers : realUsers,
  clubs: useFake ? fakeClubs : realClubs,
  performances: useFake ? fakePerformances : realPerformances,
  trainings: useFake ? fakeTrainings : realTrainings,
  competitions: useFake ? fakeCompetitions : realCompetitions,
  goals: useFake ? fakeGoals : realGoals,
  checklists: useFake ? fakeChecklists : realChecklists,
  feedbacks: useFake ? fakeFeedbacks : realFeedbacks,
};
