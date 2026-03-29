"use client";
import Modal from "./basic/modal";
import TextInput from "./basic/text_input";
import Dropdown from "./basic/dropdown";
import { useEffect, useState } from "react";
import { TextInputType } from "@/types/basic_components/text_input";
import { ColorVariant } from "@/types/theme/color_variants";
import { Club } from "@/types/dto/Club";
import { useClub } from "@/hooks/useClub";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { useGroup } from "@/hooks/useGroup";
import { useProfile } from "@/hooks/useProfile";
import { ChildProfile, ParentProfile } from "@/types/dto/UserProfile";
import { useRouter } from "next/navigation";

interface JoinGroupModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  groupId?: number;
}

const JoinGroupModal = ({ open, setOpen, groupId }: JoinGroupModalProps) => {
  const [search] = useState("");
  const { profile, getProfile } = useProfile();
  const [selectedGroup, setSelectedGroup] = useState<TrainingGroup | null>(
    null,
  );
  const router = useRouter();
  const [selectedChild, setSelectedChild] = useState<ChildProfile | null>(null);
  const { groups, getGroups, joinGroup } = useGroup();
  const handleSubmit = async () => {
    if (selectedGroup && selectedChild) {
      await joinGroup(selectedGroup.group_id, selectedChild.userId);
    }
    setOpen(false);
    router.replace("/profile");
  };
  useEffect(() => {
    if (open) getGroups();
  }, [open, getGroups]);

  useEffect(() => {
    if (groupId) {
      const group = groups.find((g) => g.group_id === groupId);
      console.log(groups);
      if (group) setSelectedGroup(group);
    }
  }, [groupId, groups]);

  useEffect(() => {
    if (!profile) getProfile();
  }, [profile]);

  return (
    <Modal
      open={open}
      setOpen={setOpen}
      title={"Eine Gruppe beitreten"}
      onCancel={() => setOpen(false)}
      onSubmit={handleSubmit}
      cancelText="Abbrechen"
      colorVariant={ColorVariant.DEFAULT}
      submitText={"Beitreten"}
    >
      <div className="flex flex-col py-12 gap-4">
        <Dropdown
          title={
            selectedChild
              ? `Kind auswählen: ${selectedChild.displayName}`
              : "Kind auswählen"
          }
          values={
            (profile as ParentProfile)?.children?.map(
              (child) => child.displayName,
            ) || []
          }
          onSelect={(i) =>
            setSelectedChild((profile! as ParentProfile)!.children?.[i] || null)
          }
        />
        <Dropdown
          title={
            selectedGroup
              ? `Gruppe auswählen: ${selectedGroup.name}`
              : "Gruppe auswählen"
          }
          values={groups.map((group) => group.name)}
          onSelect={(i) => setSelectedGroup(groups[i])}
        />
      </div>
    </Modal>
  );
};

export default JoinGroupModal;
