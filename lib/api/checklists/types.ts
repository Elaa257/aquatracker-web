import { CheckList, CheckListElement } from "@/types/dto/TrainingGroup";

export interface ChecklistsApi {
  create(data: { groupId: number; name: string }): Promise<CheckList>;
  get(id: number): Promise<CheckList>;
  update(id: number, data: { name: string }): Promise<CheckList>;
  delete(id: number): Promise<void>;
  getElements(id: number): Promise<CheckListElement[]>;
  createElement(data: {
    checklistId: number;
    text: string;
  }): Promise<CheckListElement>;
  getElement(id: number, elementId: number): Promise<CheckListElement>;
  updateElement(
    id: number,
    elementId: number,
    data: { text: string },
  ): Promise<CheckListElement>;
  deleteElement(id: number, elementId: number): Promise<void>;
}
