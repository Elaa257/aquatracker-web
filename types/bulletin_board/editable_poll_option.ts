import { TextInputProps } from "../basic_components/text_input";

export interface EditablePollOptionProps extends TextInputProps {
    showDeleteBtn?: boolean;
    onDelete: () => void;
}