"use client";

import Image from "next/image";
import { useState } from "react";
import { avatarMap } from "@/types/mapping/avatarMap";
import Button from "@/components/basic/button";

type Props = {
  value?: string;
  onChange: (avatarId: string) => void;
};

export default function ProfileImageSelector({ value, onChange }: Props) {
  const [selected, setSelected] = useState(value || "");

  const defaultAvatars = ["avatar1", "avatar2", "avatar3", "avatar4"];

  const handleSelect = (img: string) => {
    setSelected(img);
    onChange(img);
  };

  const handleDeleteProfileImage = () => {
    handleSelect("");
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Aktuelles Bild */}
      <div className="w-28 h-28 rounded-full overflow-hidden">
        <Image
          src={value ? avatarMap[value] : "/default-avatar.svg"}
          alt="Profilbild"
          width={170}
          height={170}
          className="object-cover w-full h-full"
        />
      </div>

      {/* Auswahl */}
      <div className="grid grid-cols-4 gap-3">
        {defaultAvatars.map((img) => (
          <button
            key={avatarMap[img]}
            onClick={() => handleSelect(img)}
            className={`w-16 h-16 rounded-full overflow-hidden border-2 ${
              selected === img ? "border-primary" : "border-transparent"
            }`}
          >
            <Image
              src={avatarMap[img] || "/default-avatar.svg"}
              alt="Avatar"
              width={64}
              height={64}
              className="object-cover w-full h-full"
            />
          </button>
        ))}
      </div>

      {selected !== "" && (
        <Button onClick={handleDeleteProfileImage} className="px-2 py-1">
          <span className="text-xs font-extralight">Profilbild entfernen</span>
        </Button>
      )}
    </div>
  );
}
