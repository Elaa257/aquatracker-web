import { Api } from "./Api";
import { FakeApi } from "./FakeApi";
import type { IApi } from "./types";

export const api: IApi =
  process.env.USE_FAKE_API === "true" ? new FakeApi() : new Api();

export type {
  IApi,
  AddPerformanceInput,
  RegisterInput,
  AuthResult,
  AuthUser,
} from "./types";
