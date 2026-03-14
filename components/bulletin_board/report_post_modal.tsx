import { ReportPostModalProps } from "@/types/bulletin_board/report_post_modal";
import Modal from "../basic/modal";
import { ExclamationTriangleIcon } from "@heroicons/react/20/solid";
import { ColorVariant } from "@/types/theme/color_variants";
import Post from "./post";
import CheckboxList from "../basic/checkbox_list";

export default function ReportPostModal(props: ReportPostModalProps) {
  return (
    <Modal
      open={props.open}
      setOpen={props.setOpen}
      title="Möchten Sie diesen Beitrag melden?"
      icon={ExclamationTriangleIcon}
      colorVariant={ColorVariant.WARNING}
      submitText="Melden"
      onSubmit={() => {}} // TODO: actually report the post
    >
      <Post
        title={props.post.title}
        profilePicture={
          <div className="bg-on-surface h-full w-full rounded-full"></div>
        } // TODO: profile picture handling. this will be implemented in a future issue.
        userName={props.post.createdBy}
      >
        {props.post.content}
        {props.post.poll && (
          <div className="mt-5">
            <CheckboxList
              title={props.post.poll.title}
              onChange={console.log}
              elements={props.post.poll.options.map((option) => ({
                title: option.text,
                checked: false,
                showOnly: true,
              }))}
            />
          </div>
        )}
      </Post>
    </Modal>
  );
}
