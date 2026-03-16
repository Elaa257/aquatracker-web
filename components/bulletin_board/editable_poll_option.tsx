import TextInput from "@/components/basic/text_input";
import { EditablePollOptionProps } from "@/types/bulletin_board/editable_poll_option";
import { TrashIcon } from "@heroicons/react/20/solid";

export default function EditablePollOption({
  showDeleteBtn,
  onDelete,
  ...rest
}: EditablePollOptionProps) {
  return (
    <div className="flex gap-2 items-center w-full">
      <TextInput {...rest} />
      {showDeleteBtn && (
        <TrashIcon
          className="size-4 cursor-pointer hover:text-error text-gray-400"
          onClick={() => onDelete()}
        />
      )}
    </div>
  );
}
