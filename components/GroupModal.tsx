import Modal from "./basic/modal";
import TextInput from "./basic/text_input";
import { useEffect, useRef, useState } from "react";
import { ColorVariant } from "@/types/theme/color_variants";
import { TextInputType } from "@/types/basic_components/text_input";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { toast } from "sonner";
import { PlusIcon, TrashIcon } from "@heroicons/react/20/solid";
import { useGroup } from "@/hooks/useGroup";
import {
  createGroup,
  updateGroup,
  createGroupTime,
  deleteGroupTime,
  removeGroupMember,
} from "@/lib/clientApi";
import { useRouter } from "next/navigation";
import { useProfile } from "@/hooks/useProfile";
import Button from "@/components/basic/button";

interface Session {
  group_time_id?: number;
  weekday: string;
  from: string;
  to: string;
  location: string;
}

interface GroupModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  mode: "create" | "edit";
  groupData: TrainingGroup | null;
}

const WEEKDAYS = [
  "Montag",
  "Dienstag",
  "Mittwoch",
  "Donnerstag",
  "Freitag",
  "Samstag",
  "Sonntag",
];

const emptySession = (): Session => ({
  weekday: WEEKDAYS[0],
  from: "",
  to: "",
  location: "",
});

const sessionsFromGroup = (group: TrainingGroup | null): Session[] => {
  if (group?.group_times?.length) {
    return group.group_times.map((t) => ({
      group_time_id: t.group_time_id,
      weekday: t.weekday,
      from: t.start_time.slice(0, 5),
      to: t.end_time.slice(0, 5),
      location: t.location,
    }));
  }
  return [emptySession()];
};

const GroupModal = ({ open, setOpen, mode, groupData }: GroupModalProps) => {
  const router = useRouter();
  const { getGroup, getGroups } = useGroup();
  const { profile } = useProfile();

  const [name, setName] = useState(groupData?.name ?? "");
  const [sessions, setSessions] = useState<Session[]>(
    sessionsFromGroup(groupData),
  );
  const [members, setMembers] = useState(groupData?.members ?? []);

  const prevOpenRef = useRef(false);
  useEffect(() => {
    const justOpened = open && !prevOpenRef.current;
    prevOpenRef.current = open;
    if (!justOpened) return;

    if (mode === "edit" && !groupData) {
      toast.error("Bitte zuerst eine Trainingsgruppe auswählen");
      setOpen(false);
      return;
    }
    setName(groupData?.name ?? ""); // eslint-disable-line
    setSessions(sessionsFromGroup(groupData));
    setMembers(groupData?.members ?? []);
  }, [open, groupData, mode, setOpen]);

  const updateSession = (
    index: number,
    field: keyof Session,
    value: string,
  ) => {
    setSessions((prev) =>
      prev.map((s, i) => (i === index ? { ...s, [field]: value } : s)),
    );
  };

  const removeSession = (index: number) => {
    setSessions((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    for (const s of sessions) {
      if ((s.from || s.to) && (!s.from || !s.to || s.from >= s.to)) {
        toast.error("Die Endzeit muss nach der Startzeit liegen");
        return;
      }
    }

    if (!profile) return;

    const filledSessions = sessions.filter((s) => s.from && s.to);

    if (mode === "create") {
      const created = await createGroup({ name, trainer_id: profile.userId! });
      if (created?.group_id) {
        await Promise.all(
          filledSessions.map((s) =>
            createGroupTime(created.group_id, {
              weekday: s.weekday,
              start_time: s.from,
              end_time: s.to,
              location: s.location,
            }),
          ),
        );
        await getGroup(created.group_id);
      }
      await getGroups();
      await useProfile.getState().getProfile();
      router.refresh();
    }

    if (mode === "edit" && groupData) {
      await updateGroup(groupData.group_id, {
        name,
        trainer_id: profile.userId!,
      });
      await Promise.all(
        (groupData.group_times ?? []).map((t) =>
          deleteGroupTime(groupData.group_id, t.group_time_id).catch(() => {}),
        ),
      );
      await Promise.all(
        filledSessions.map((s) =>
          createGroupTime(groupData.group_id, {
            weekday: s.weekday,
            start_time: s.from,
            end_time: s.to,
            location: s.location,
          }),
        ),
      );
      await getGroup(groupData.group_id);
    }

    setOpen(false);
  };

  const trainingInfos = (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-on-surface">Trainingsinfos</span>
        <button
          type="button"
          onClick={() => setSessions((prev) => [...prev, emptySession()])}
          className="flex items-center gap-1 text-sm text-primary hover:text-primary/80"
        >
          <PlusIcon className="h-4 w-4" />
          Hinzufügen
        </button>
      </div>
      {sessions.map((session, index) => (
        <div
          key={index}
          className="flex flex-col gap-2 rounded-md border border-outline p-3"
        >
          <div className="flex flex-row flex-wrap gap-2 items-center">
            <select
              value={session.weekday}
              onChange={(e) => updateSession(index, "weekday", e.target.value)}
              className="rounded border border-outline bg-card px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {WEEKDAYS.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
            <input
              type="time"
              value={session.from}
              onChange={(e) => updateSession(index, "from", e.target.value)}
              className="rounded border border-outline bg-card px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <span className="text-sm text-on-surface">bis</span>
            <input
              type="time"
              value={session.to}
              onChange={(e) => updateSession(index, "to", e.target.value)}
              className="rounded border border-outline bg-card px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {sessions.length > 1 && (
              <Button
                onClick={() => removeSession(index)}
                className="ml-auto bg-transparent text-red-500 hover:text-red-700"
                isIconButton={true}
              >
                <TrashIcon className="h-4 w-4" />
              </Button>
            )}
          </div>
          <TextInput
            placeholder="Trainingsort"
            value={session.location}
            onChange={(e) => updateSession(index, "location", e.target.value)}
            type={TextInputType.TEXT}
          />
        </div>
      ))}
      {members.length > 0 && (
        <div className="flex flex-col gap-2 mt-4">
          <span className="text-sm text-on-surface font-semibold">
            Mitglieder
          </span>
          <ul className="list-none text-on-surface text-sm flex flex-col gap-1">
            {members.map((member) => (
              <li
                key={member.user_id}
                className="flex flex-row items-center gap-2"
              >
                <span>{member.display_name}</span>
                <button
                  type="button"
                  onClick={async () => {
                    if (!groupData) return;
                    await removeGroupMember(groupData.group_id, member.user_id);
                    toast.success(`${member.display_name} entfernt`);
                    setMembers((prev) =>
                      prev.filter((m) => m.user_id !== member.user_id),
                    );
                    await getGroup(groupData.group_id);
                  }}
                  className="text-red-500 hover:text-red-700"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  return (
    <Modal
      open={open}
      setOpen={setOpen}
      title={mode === "create" ? "Gruppe erstellen" : "Gruppe bearbeiten"}
      onCancel={() => setOpen(false)}
      onSubmit={handleSubmit}
      autoCloseOnSubmit={false}
      cancelText="Abbrechen"
      submitText={mode === "edit" ? "Speichern" : "Erstellen"}
      colorVariant={ColorVariant.DEFAULT}
    >
      <div className="flex flex-col gap-4">
        <TextInput
          title="Gruppenname"
          value={name}
          onChange={(e) => setName(e.target.value)}
          type={TextInputType.TEXT}
        />
        {trainingInfos}
      </div>
    </Modal>
  );
};

export default GroupModal;
