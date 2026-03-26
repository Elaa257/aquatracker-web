import Modal from "../basic/modal";
import TextInput from "../basic/text_input";
import Toggle from "../basic/toggle";
import { PlusCircleIcon } from "@heroicons/react/20/solid";
import { ColorVariant } from "@/types/theme/color_variants";
import { CreatePostModalProps } from "@/types/bulletin_board/create_post_modal";
import CheckboxList from "../basic/checkbox_list";
import Button from "../basic/button";
import { ChangeEvent, useEffect, useReducer } from "react";
import EditablePollOption from "@/components/bulletin_board/editable_poll_option";
import TextArea from "../basic/textarea";

type FormState = {
  pollTitle: string;
  pollText: string;
  hasPoll: boolean;
  pollMultiChoice: boolean;
  pollOptionValues: string[];
};

const initialState: FormState = {
  pollTitle: "",
  pollText: "",
  hasPoll: false,
  pollMultiChoice: false,
  pollOptionValues: ["", ""],
};

function formReducer(
  state: FormState,
  action: { type: "reset" } | { type: "set"; patch: Partial<FormState> },
): FormState {
  if (action.type === "reset") return initialState;
  return { ...state, ...action.patch };
}

export default function CreatePostModal(props: CreatePostModalProps) {
  const [
    { pollTitle, pollText, hasPoll, pollMultiChoice, pollOptionValues },
    dispatch,
  ] = useReducer(formReducer, initialState);

  useEffect(() => {
    if (!props.open) dispatch({ type: "reset" });
  }, [props.open]);

  const setOptions = (pollOptionValues: string[]) =>
    dispatch({ type: "set", patch: { pollOptionValues } });

  const addEmptyOption = () => setOptions([...pollOptionValues, ""]);

  const updateOption = (index: number, value: string) => {
    const updated = [...pollOptionValues];
    updated[index] = value;
    setOptions(updated);
  };

  const deleteOption = (index: number) =>
    setOptions(pollOptionValues.filter((_, i) => i !== index));

  const pollOptions = pollOptionValues.map((value, i) => ({
    title: (
      <EditablePollOption
        value={value}
        showDeleteBtn={pollOptionValues.length > 2}
        onChange={(e: ChangeEvent<HTMLInputElement, HTMLInputElement>) =>
          updateOption(i, e.target.value)
        }
        onDelete={() => deleteOption(i)}
      />
    ),
    checked: false,
    disabled: false,
    showOnly: true,
  }));

  return (
    <Modal
      {...props}
      title="Beitrag erstellen"
      icon={PlusCircleIcon}
      colorVariant={ColorVariant.DEFAULT}
      submitText="Erstellen"
      onSubmit={() => {
        props.onSubmitPost?.(
          pollTitle,
          pollText,
          hasPoll
            ? {
                title: pollTitle,
                multiChoice: pollMultiChoice,
                options: pollOptionValues
                  .filter(Boolean)
                  .map((t) => ({ text: t, votes: [] })),
              }
            : undefined,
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
          value={pollTitle}
          onChange={(e: ChangeEvent<HTMLInputElement, HTMLInputElement>) =>
            dispatch({ type: "set", patch: { pollTitle: e.target.value } })
          }
        />
        <TextArea
          title="Text"
          value={pollText}
          onChange={(
            e: ChangeEvent<HTMLTextAreaElement, HTMLTextAreaElement>,
          ) => dispatch({ type: "set", patch: { pollText: e.target.value } })}
        />

        <hr className="border-card-alt" />

        <Toggle
          toggled={hasPoll}
          onChange={(v) => dispatch({ type: "set", patch: { hasPoll: v } })}
          title="Umfrage"
        />

        {hasPoll && (
          <>
            <Toggle
              toggled={pollMultiChoice}
              onChange={(v) =>
                dispatch({ type: "set", patch: { pollMultiChoice: v } })
              }
              title="Mehrfachauswahl"
            />

            <CheckboxList
              title="Optionen"
              onChange={console.log}
              elements={pollOptions}
            />

            <Button
              colorVariant={ColorVariant.DEFAULT}
              onClick={addEmptyOption}
            >
              Option hinzufügen
            </Button>
          </>
        )}
      </div>
    </Modal>
  );
}
