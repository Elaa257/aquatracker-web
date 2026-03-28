import { ReportPostModalProps } from "@/types/bulletin_board/report_post_modal";
import Modal from "../basic/modal";
import { ExclamationTriangleIcon } from "@heroicons/react/20/solid";
import { ColorVariant } from "@/types/theme/color_variants";
import Post from "./post";
import CheckboxList from "../basic/checkbox_list";
import TextInput from "../basic/text_input";
import { useState } from "react";

export default function ReportPostModal(props: ReportPostModalProps) {
  const [reportReason, setReportReason] = useState("");
  const [reportAnnotation, setReportAnnotation] = useState("");

  return (
    <Modal
      open={props.open}
      setOpen={props.setOpen}
      title="Möchten Sie diesen Beitrag melden?"
      icon={ExclamationTriangleIcon}
      colorVariant={ColorVariant.WARNING}
      submitText="Melden"
      autoCloseOnSubmit={false}
      onSubmit={async () => {
        if (!reportReason) {
          setReportAnnotation("Bitte trage einen Grund ein");
        } else {
          await props.onReport?.(reportReason);
          props.setOpen(false);
        }
      }}
    >
      <Post
        title={props.post.title}
        profilePicture={
          <div className="bg-on-surface h-full w-full rounded-full"></div>
        } // TODO: profile picture handling. this will be implemented in a future issue.
        userName={props.post.createdBy}
      >
        {props.post.content}
        {props.post.polls && props.post.polls.length > 0 && (
          <div className="mt-5 flex flex-col gap-3">
            {props.post.polls.map((poll, i) => (
              <CheckboxList
                key={i}
                title={poll.title}
                onChange={console.log}
                elements={poll.options.map((option) => ({
                  title: option.text,
                  checked: false,
                  showOnly: true,
                }))}
              />
            ))}
          </div>
        )}
      </Post>
      <div className="mt-2" />
      <TextInput
        data-cy="report-reason-input"
        highlight={reportAnnotation != ""}
        annotation={reportAnnotation}
        value={reportReason}
        onChange={(e) => {
          setReportReason(e.target.value);
          setReportAnnotation("");
        }}
        title="Grund der Meldung"
        placeholder="z.B. Spam, Hassbeitrag, etc."
      />
    </Modal>
  );
}
