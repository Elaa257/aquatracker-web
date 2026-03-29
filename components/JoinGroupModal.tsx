"use client";
import Modal from "./basic/modal";
import Dropdown from "./basic/dropdown";
import { useEffect, useState } from "react";
import { ColorVariant } from "@/types/theme/color_variants";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { useGroup } from "@/hooks/useGroup";
import { useProfile } from "@/hooks/useProfile";
import { ChildProfile, ParentProfile } from "@/types/dto/UserProfile";
import { useRouter } from "next/navigation";
import { AddChildModal } from "./AddChildModal";
import { fetchGroupAction } from "@/lib/actions";

interface JoinGroupModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  groupId?: number;
}

const JoinGroupModal = ({ open, setOpen, groupId }: JoinGroupModalProps) => {
  const { profile, getProfile } = useProfile();
  const [selectedGroup, setSelectedGroup] = useState<TrainingGroup | null>(
    null,
  );
  const router = useRouter();
  const [selectedChild, setSelectedChild] = useState<ChildProfile | null>(null);
  const [addChildOpen, setAddChildOpen] = useState(false);
  const { groups, joinGroup } = useGroup();

  const handleSubmit = async () => {
    if (selectedGroup && selectedChild) {
      await joinGroup(selectedGroup.group_id, selectedChild.userId);
    }
    setOpen(false);
    router.replace("/profile");
  };

  useEffect(() => {
    const fetchSingleGroup = async () => {
      if (open && groupId) {
        try {
          console.log("Fetching single group for ID:", groupId);
          const fetchedGroup = await fetchGroupAction(groupId); 
          setSelectedGroup(fetchedGroup); 
          console.log("Here is the single group:", fetchedGroup);
          
        } catch (error) {
          console.error("Oops, failed to fetch the group:", error);
        }
      }
    };

    fetchSingleGroup();
  }, [open, groupId]);

  useEffect(() => {
    getProfile();
  }, [getProfile]);

  const title = selectedGroup
    ? `Gruppe beitreten: ${selectedGroup.name}`
    : groupId
      ? "Gruppe beitreten..."
      : "Eine Gruppe beitreten";

  return (
    <>
      <Modal
        open={open}
        setOpen={setOpen}
        title={title}
        onCancel={() => setOpen(false)}
        onSubmit={handleSubmit}
        cancelText="Abbrechen"
        colorVariant={ColorVariant.DEFAULT}
        submitText={"Beitreten"}
      >
        <div className="flex flex-col py-4 gap-4">
          <p className="text-sm text-on-surface">
            {groupId
              ? "Du wurdest erfolgreich dem Verein hinzugefügt! Bitte wähle dein Kind aus, um es der Trainingsgruppe hinzuzufügen."
              : "Wähle ein Kind und eine Trainingsgruppe aus."}
          </p>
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
              setSelectedChild(
                (profile! as ParentProfile)!.children?.[i] || null,
              )
            }
          />
          <button
            type="button"
            onClick={() => setAddChildOpen(true)}
            className="text-sm text-primary hover:underline text-left"
          >
            + Neues Kind anlegen
          </button>
          {!groupId && (
            <Dropdown
              title={
                selectedGroup
                  ? `Gruppe auswählen: ${selectedGroup.name}`
                  : "Gruppe auswählen"
              }
              values={groups.map((group) => group.name)}
              onSelect={(i) => setSelectedGroup(groups[i])}
            />
          )}
        </div>
      </Modal>
      <AddChildModal
        open={addChildOpen}
        setOpen={setAddChildOpen}
        parentId={0}
        clubId={(profile as ParentProfile)?.club?.club_id}
        groupId={selectedGroup?.group_id}
        onChildAdded={() => {
          setAddChildOpen(false);
          const children = (useProfile.getState().profile as ParentProfile)
            ?.children;
          if (children && children.length > 0) {
            setSelectedChild(children[children.length - 1]);
          }
        }}
      />
    </>
  );
};

export default JoinGroupModal;
