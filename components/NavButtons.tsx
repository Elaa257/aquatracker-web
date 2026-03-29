import Button from "@/components/basic/button";
import { Role, TrainerProfile } from "@/types/dto/UserProfile";
import { ColorVariant } from "@/types/theme/color_variants";
import {
  ArrowLeftEndOnRectangleIcon,
  ArrowLeftStartOnRectangleIcon,
  ClipboardDocumentListIcon,
  Cog6ToothIcon,
  UserIcon,
} from "@heroicons/react/16/solid";
import { TrainerInviteButton } from "@/components/TrainerInviteButton";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { TrainerClubButton } from "./TrainerClubButton";
import { useEffect } from "react";
import { TrainerGroupButton } from "./TrainerGroupButton";
import { useProfile } from "@/hooks/useProfile";

type NavButtonsProps = {
  mobile?: boolean;
  setMenuOpen: (open: boolean) => void;
  setIsEditProfileOpen: (open: boolean) => void;
};

export function NavButtons({
  mobile = false,
  setMenuOpen,
  setIsEditProfileOpen,
}: NavButtonsProps) {
  const router = useRouter();

  const pathname = usePathname();

  const isProfilePage = pathname === "/profile";

  const { isSignedIn, logout, user } = useAuth();

  const { profile, getProfile } = useProfile();

  useEffect(() => {
    if (isSignedIn) getProfile();
  }, [isSignedIn, getProfile]);

  return (
    <div
      className={`flex ${
        mobile ? "flex-col w-full" : "flex-row"
      } gap-2 items-center`}
    >
      {isSignedIn && (
        <Button
          onClick={() => {
            router.push("/profile");
            setMenuOpen(false);
          }}
          title="Profil"
          colorVariant={ColorVariant.DEFAULT}
          className="w-full md:w-auto"
        >
          <div className="flex gap-2 items-center">
            <UserIcon className="h-5 w-5" />
            <span
              className={`${mobile ? "inline" : "hidden sm:inline"} font-medium text-base`}
            >
              Profil
            </span>
          </div>
        </Button>
      )}

      {isSignedIn && user?.role !== Role.child && (
        <Button
          onClick={() => {
            router.push("/"); //TODO: link to board
            setMenuOpen(false);
          }}
          title="Schwarzes Brett"
          colorVariant={ColorVariant.DEFAULT}
          className="w-full md:w-auto"
        >
          <div className="flex gap-2 items-center">
            <ClipboardDocumentListIcon className="h-5 w-5" />
            <span
              className={`${mobile ? "inline" : "hidden sm:inline"} font-medium text-base`}
            >
              Schwarzes Brett
            </span>
          </div>
        </Button>
      )}

      {isSignedIn && isProfilePage && user?.role !== Role.child && (
        <Button
          onClick={() => {
            setIsEditProfileOpen(true);
            setMenuOpen(false);
          }}
          title="Einstellungen"
          colorVariant={ColorVariant.DEFAULT}
          className="w-full md:w-auto"
        >
          <div className="flex gap-2 items-center">
            <Cog6ToothIcon className="h-5 w-5" />
            <span
              className={`${mobile ? "inline" : "hidden sm:inline"} font-medium text-base`}
            >
              Einstellungen
            </span>
          </div>
        </Button>
      )}

      {isSignedIn &&
        isProfilePage &&
        user?.role === Role.trainer &&
        profile?.club && (
          <div className="w-full md:w-auto flex justify-center">
            <TrainerInviteButton />
          </div>
        )}

      {isSignedIn &&
        isProfilePage &&
        profile &&
        user?.role === Role.trainer && (
          <div className="w-full md:w-auto flex justify-center">
            <TrainerClubButton profile={profile as TrainerProfile} />
          </div>
        )}

      {isSignedIn &&
        isProfilePage &&
        profile &&
        user?.role === Role.trainer && (
          <div className="w-full md:w-auto flex justify-center">
            <TrainerGroupButton />
          </div>
        )}

      {isSignedIn ? (
        <Button
          onClick={() => {
            logout();
            setMenuOpen(false);
          }}
          title="Abmelden"
          colorVariant={ColorVariant.DEFAULT}
          className="w-full md:w-auto"
        >
          <div className="flex gap-2 items-center">
            <ArrowLeftStartOnRectangleIcon className="h-5 w-5" />
            <span
              className={`${mobile ? "inline" : "hidden sm:inline"} font-medium text-base`}
            >
              Abmelden
            </span>
          </div>
        </Button>
      ) : (
        <Button
          onClick={() => {
            router.push("/login");
            setMenuOpen(false);
          }}
          title="Anmelden"
          colorVariant={ColorVariant.DEFAULT}
          className="w-full md:w-auto"
        >
          <div className="flex gap-2 items-center">
            <ArrowLeftEndOnRectangleIcon className="h-5 w-5" />
            <span
              className={`${mobile ? "inline" : "hidden sm:inline"} font-medium text-base`}
            >
              Anmelden
            </span>
          </div>
        </Button>
      )}
    </div>
  );
}
