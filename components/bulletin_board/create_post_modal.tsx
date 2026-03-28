import Modal from "../basic/modal";
import TextInput from "../basic/text_input";
import { PlusCircleIcon, PlusIcon, TrashIcon } from "@heroicons/react/20/solid";
import { ColorVariant } from "@/types/theme/color_variants";
import { CreatePostModalProps } from "@/types/bulletin_board/create_post_modal";
import Button from "../basic/button";
import { ChangeEvent, useEffect, useReducer } from "react";
import EditablePollOption from "@/components/bulletin_board/editable_poll_option";
import TextArea from "../basic/textarea";
import type { Poll } from "@/types/dto/Poll";

type PollDraft = {
  title: string;
  multiChoice: boolean;
  options: string[];
};

type FormState = {
  postTitle: string;
  postText: string;
  polls: PollDraft[];
};

const emptyState: FormState = {
  postTitle: "",
  postText: "",
  polls: [],
};

type Action =
  | { type: "reset" }
  | { type: "setTitle"; value: string }
  | { type: "setText"; value: string }
  | { type: "addPoll" }
  | { type: "removePoll"; index: number }
  | { type: "setPollTitle"; index: number; value: string }
  | { type: "setPollMultiChoice"; index: number; value: boolean }
  | { type: "addOption"; pollIndex: number }
  | { type: "updateOption"; pollIndex: number; optIndex: number; value: string }
  | { type: "removeOption"; pollIndex: number; optIndex: number };

function formReducer(state: FormState, action: Action): FormState {
  switch (action.type) {
    case "reset":
      return emptyState;
    case "setTitle":
      return { ...state, postTitle: action.value };
    case "setText":
      return { ...state, postText: action.value };
    case "addPoll":
      return {
        ...state,
        polls: [
          ...state.polls,
          { title: "", multiChoice: false, options: ["", ""] },
        ],
      };
    case "removePoll":
      return {
        ...state,
        polls: state.polls.filter((_, i) => i !== action.index),
      };
    case "setPollTitle": {
      const polls = [...state.polls];
      polls[action.index] = { ...polls[action.index], title: action.value };
      return { ...state, polls };
    }
    case "setPollMultiChoice": {
      const polls = [...state.polls];
      polls[action.index] = {
        ...polls[action.index],
        multiChoice: action.value,
      };
      return { ...state, polls };
    }
    case "addOption": {
      const polls = [...state.polls];
      polls[action.pollIndex] = {
        ...polls[action.pollIndex],
        options: [...polls[action.pollIndex].options, ""],
      };
      return { ...state, polls };
    }
    case "updateOption": {
      const polls = [...state.polls];
      const options = [...polls[action.pollIndex].options];
      options[action.optIndex] = action.value;
      polls[action.pollIndex] = { ...polls[action.pollIndex], options };
      return { ...state, polls };
    }
    case "removeOption": {
      const polls = [...state.polls];
      polls[action.pollIndex] = {
        ...polls[action.pollIndex],
        options: polls[action.pollIndex].options.filter(
          (_, i) => i !== action.optIndex,
        ),
      };
      return { ...state, polls };
    }
  }
}

/** Strip polls with no title and no non-empty options; strip empty options within polls. */
function cleanPolls(drafts: PollDraft[]): Poll[] {
  return drafts
    .map((p) => ({
      id: 0,
      title: p.title,
      multiChoice: p.multiChoice,
      options: p.options
        .filter((o) => o.trim() !== "")
        .map((t) => ({ id: 0, text: t, votes: [] })),
    }))
    .filter((p) => p.title.trim() !== "" || p.options.length > 0);
}

export default function CreatePostModal(props: CreatePostModalProps) {
  const isEdit = props.mode === "edit";

  const [{ postTitle, postText, polls }, dispatch] = useReducer(
    formReducer,
    emptyState,
  );

  useEffect(() => {
    if (props.open && isEdit) {
      dispatch({ type: "setTitle", value: props.initialTitle ?? "" });
      dispatch({ type: "setText", value: props.initialContent ?? "" });
    } else if (!props.open) {
      dispatch({ type: "reset" });
    }
  }, [props.open, isEdit, props.initialTitle, props.initialContent]);

  return (
    <Modal
      {...props}
      title={isEdit ? "Beitrag bearbeiten" : "Beitrag erstellen"}
      icon={PlusCircleIcon}
      colorVariant={ColorVariant.DEFAULT}
      submitText={isEdit ? "Speichern" : "Erstellen"}
      onSubmit={() => {
        props.onSubmitPost?.(
          postTitle,
          postText,
          isEdit ? undefined : cleanPolls(polls),
        );
      }}
    >
      <div className="flex flex-col gap-3 w-full min-w-full grow">
        {props.destination && (
          <p className="text-sm text-gray-500">
            Wird gepostet in:{" "}
            <span className="font-semibold text-on-surface">
              {props.destination}
            </span>
          </p>
        )}

        <TextInput
          title="Titel"
          data-cy="post-title-input"
          value={postTitle}
          onChange={(e: ChangeEvent<HTMLInputElement, HTMLInputElement>) =>
            dispatch({ type: "setTitle", value: e.target.value })
          }
        />
        <TextArea
          title="Text"
          data-cy="post-text-input"
          value={postText}
          onChange={(
            e: ChangeEvent<HTMLTextAreaElement, HTMLTextAreaElement>,
          ) => dispatch({ type: "setText", value: e.target.value })}
        />

        {!isEdit && polls.length > 0 && <hr className="border-card-alt" />}

        {!isEdit &&
          polls.map((poll, pi) => (
            <div
              key={pi}
              data-cy={`poll-container-${pi}`}
              className="flex flex-col gap-2 p-3 rounded-lg border border-card-alt"
            >
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <TextInput
                    title={`Umfrage ${pi + 1}`}
                    data-cy={`poll-title-${pi}`}
                    value={poll.title}
                    onChange={(
                      e: ChangeEvent<HTMLInputElement, HTMLInputElement>,
                    ) =>
                      dispatch({
                        type: "setPollTitle",
                        index: pi,
                        value: e.target.value,
                      })
                    }
                  />
                </div>
                <button
                  type="button"
                  onClick={() => dispatch({ type: "removePoll", index: pi })}
                  className="mb-1 text-gray-400 hover:text-red-500 transition"
                >
                  <TrashIcon className="h-5 w-5" />
                </button>
              </div>

              <div
                data-cy={`poll-options-${pi}`}
                className="flex flex-col gap-2"
              >
                {poll.options.map((value, oi) => (
                  <div key={oi} className="flex items-center gap-2">
                    <span className="text-sm text-gray-400 w-5 shrink-0">
                      {oi + 1}.
                    </span>
                    <EditablePollOption
                      value={value}
                      showDeleteBtn={poll.options.length > 2}
                      onChange={(
                        e: ChangeEvent<HTMLInputElement, HTMLInputElement>,
                      ) =>
                        dispatch({
                          type: "updateOption",
                          pollIndex: pi,
                          optIndex: oi,
                          value: e.target.value,
                        })
                      }
                      onDelete={() =>
                        dispatch({
                          type: "removeOption",
                          pollIndex: pi,
                          optIndex: oi,
                        })
                      }
                    />
                  </div>
                ))}
              </div>

              <Button
                onClick={() => dispatch({ type: "addOption", pollIndex: pi })}
                className="border border-dashed border-card-alt"
              >
                <PlusIcon className="h-4 w-4 mr-1" />
                Option hinzufügen
              </Button>
            </div>
          ))}

        {!isEdit && (
          <Button
            data-cy="add-poll-btn"
            onClick={() => dispatch({ type: "addPoll" })}
            className="border border-dashed border-card-alt"
          >
            <PlusIcon className="h-4 w-4 mr-1" />
            Umfrage hinzufügen
          </Button>
        )}
      </div>
    </Modal>
  );
}
