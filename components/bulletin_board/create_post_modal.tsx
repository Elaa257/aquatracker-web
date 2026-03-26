import Modal from "../basic/modal";
import TextInput from "../basic/text_input";
import Toggle from "../basic/toggle";
import { PlusCircleIcon } from "@heroicons/react/20/solid";
import { ColorVariant } from "@/types/theme/color_variants";
import { CreatePostModalProps } from "@/types/bulletin_board/create_post_modal";
import CheckboxList from "../basic/checkbox_list";
import Button from "../basic/button";
import { ChangeEvent, useEffect, useState } from "react";
import EditablePollOption from "@/components/bulletin_board/editable_poll_option";
import TextArea from "../basic/textarea";

export default function CreatePostModal(props: CreatePostModalProps) {
  const [pollTitle, setPollTitle] = useState("");
  const [pollText, setPollText] = useState("");
  const [hasPoll, setHasPoll] = useState(false);
  const [pollMultiChoice, setPollMultiChoice] = useState(false);

  const [pollOptionValues, setPollOptionValues] = useState<string[]>(["", ""]);

  useEffect(() => {
    if (!props.open) {
      setPollTitle("");
      setPollText("");
      setHasPoll(false);
      setPollMultiChoice(false);
      setPollOptionValues(["", ""]);
    }
  }, [props.open]);

  const addEmptyOption = () => {
    setPollOptionValues([...pollOptionValues, ""]);
  };

  const updateOption = (index: number, value: string) => {
    const updated = [...pollOptionValues];
    updated[index] = value;
    setPollOptionValues(updated);
  };

  const deleteOption = (index: number) => {
    setPollOptionValues(pollOptionValues.filter((_, i) => i !== index));
  };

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
                  .map((t) => ({ text: t, votedBy: [] })),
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
            setPollTitle(e.target.value)
          }
        />
        <TextArea
          title="Text"
          value={pollText}
          onChange={(
            e: ChangeEvent<HTMLTextAreaElement, HTMLTextAreaElement>,
          ) => setPollText(e.target.value)}
        />

        <hr className="border-card-alt" />

        <Toggle toggled={hasPoll} onChange={setHasPoll} title="Umfrage" />

        {hasPoll && (
          <>
            <Toggle
              toggled={pollMultiChoice}
              onChange={setPollMultiChoice}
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
