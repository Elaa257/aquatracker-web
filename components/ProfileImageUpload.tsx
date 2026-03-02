"use client";

import Image from "next/image";
import { useState } from "react";
import {PlusIcon} from "@heroicons/react/16/solid";

interface ProfileImageUploadProps {
    src: string;
    alt: string;
    onUpload: (file: File) => void; // Callback für Backend
}

export default function ProfileImageUpload({ src, alt, onUpload }: ProfileImageUploadProps) {
    const [preview, setPreview] = useState<string>(src);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Preview
        const reader = new FileReader();
        reader.onload = () => {
            if (reader.result) setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);

        onUpload(file);
    };

    return (
        <label className="relative w-40 h-40 rounded-full overflow-hidden cursor-pointer">
            <Image
                src={preview}
                alt={alt}
                width={170}
                height={170}
                className="object-cover w-full h-full rounded-full"
            />

            <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />

            <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition rounded-full text-white font-semibold text-sm">
                Bild ändern
            </div>

            {/*
            <div className="absolute inset-0 flex items-center justify-center rounded-full">
                <div className="bg-white rounded-full p-2 shadow-lg">
                    <PlusIcon className="h-6 w-6 text-black" />
                </div>
            </div>
            */}

        </label>
    );
}