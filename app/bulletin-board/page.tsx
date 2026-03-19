"use client";

import { useState, useEffect, useMemo } from "react";
import {
  getCurrentUserProfile,
  getPosts,
  createPost,
  getReportedPosts,
  reportPost,
} from "@/lib/actions";
import TabBar from "@/components/basic/tab_bar";
import Dropdown from "@/components/basic/dropdown";
import Pagination from "@/components/basic/pagination";
import Post from "@/components/bulletin_board/post";
import CreatePostModal from "@/components/bulletin_board/create_post_modal";
import ReportPostModal from "@/components/bulletin_board/report_post_modal";
import Button from "@/components/basic/button";
import Initials from "@/components/basic/initials";
import CheckboxList from "@/components/basic/checkbox_list";
import { ColorVariant } from "@/types/theme/color_variants";
import {
  Role,
  ProfileType,
  TrainerProfile,
  ParentProfile,
} from "@/types/dto/UserProfile";
import type { Post as PostType } from "@/types/dto/Post";
import type { PostScope } from "@/lib/api/types";

const POSTS_PER_PAGE = 4;

export default function BulletinBoardPage() {
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [selectedTab, setSelectedTab] = useState(0);
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
  const [selectedChildIndex, setSelectedChildIndex] = useState<number | null>(
    null,
  );
  const [selectedChildGroupId, setSelectedChildGroupId] = useState<
    number | null
  >(null);
  const [posts, setPosts] = useState<PostType[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [createOpen, setCreateOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportedPost, setReportPost] = useState<PostType | null>(null);

  useEffect(() => {
    getCurrentUserProfile().then((p) => setProfile(p ?? null));
  }, []);

  const isTrainer = profile?.role === Role.trainer;
  const isParent = profile?.role === Role.parent;

  const tabs = useMemo(() => {
    if (!profile || profile.role === Role.child) return [];
    const base = [{ name: "Verband" }, { name: "Verein" }];
    if (isTrainer)
      return [...base, { name: "Gruppe" }, { name: "Gemeldete Beiträge" }];
    if (isParent) return [...base, { name: "Gruppe" }];
    return base;
  }, [profile, isTrainer, isParent]);

  // For trainers: 0=Verband, 1=Verein, 2=Gruppe, 3=Gemeldete
  // For parents:  0=Verband, 1=Verein, 2=Gruppe
  const isReportedTab = isTrainer && selectedTab === 3;
  const isGruppeTab = isTrainer
    ? selectedTab === 2
    : isParent
      ? selectedTab === 2
      : false;

  const scope: PostScope =
    selectedTab === 0 ? "verband" : selectedTab === 1 ? "verein" : "gruppe";

  const scopeId = useMemo(() => {
    if (scope === "verein") return profile?.club?.id;
    if (scope === "gruppe") {
      if (isTrainer) return selectedGroupId ?? undefined;
      if (isParent) return selectedChildGroupId ?? undefined;
    }
    return undefined;
  }, [
    scope,
    profile,
    isTrainer,
    isParent,
    selectedGroupId,
    selectedChildGroupId,
  ]);

  useEffect(() => {
    const role = profile?.role;
    const reported = role === Role.trainer && selectedTab === 3;
    const gruppe =
      selectedTab === 2 && (role === Role.trainer || role === Role.parent);
    const currentScope: PostScope =
      selectedTab === 0 ? "verband" : selectedTab === 1 ? "verein" : "gruppe";

    const load = reported
      ? getReportedPosts()
      : gruppe && scopeId === undefined
        ? Promise.resolve([] as PostType[])
        : getPosts(currentScope, scopeId);

    load.then((result) => {
      setPosts(result);
      setCurrentPage(1);
    });
  }, [selectedTab, scopeId, profile?.role]);

  const canPost = useMemo(() => {
    if (!profile || isReportedTab) return false;
    if (scope === "verband") return isTrainer;
    if (scope === "verein") return true;
    if (scope === "gruppe") {
      if (isTrainer) return selectedGroupId !== null;
      if (isParent) return selectedChildGroupId !== null;
    }
    return false;
  }, [
    profile,
    scope,
    isTrainer,
    isParent,
    isReportedTab,
    selectedGroupId,
    selectedChildGroupId,
  ]);

  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  const visiblePosts = posts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE,
  );

  const trainerProfile = isTrainer ? (profile as TrainerProfile) : null;
  const parentProfile = isParent ? (profile as ParentProfile) : null;

  const handleTabSelect = (i: number) => {
    setSelectedTab(i);
    setSelectedGroupId(null);
    setSelectedChildIndex(null);
    setSelectedChildGroupId(null);
  };

  const handleCreatePost = async (
    title: string,
    content: string,
    poll?: import("@/types/dto/Poll").Poll,
  ) => {
    const post = await createPost(scope, { title, content, poll }, scopeId);
    setPosts((prev) => [post, ...prev]);
    setCreateOpen(false);
  };

  if (!profile) {
    return (
      <div className="flex justify-center items-center min-h-64 text-gray-500">
        Laden...
      </div>
    );
  }

  if (profile.role === Role.child) {
    return (
      <div className="flex justify-center items-center min-h-64 text-gray-500">
        Kein Zugriff.
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex flex-row justify-between items-end mb-4">
        <TabBar
          tabs={tabs}
          selectedTab={selectedTab}
          onSelect={handleTabSelect}
          colorVariant={ColorVariant.DEFAULT}
        />
        {canPost && (
          <Button
            colorVariant={ColorVariant.DEFAULT}
            onClick={() => setCreateOpen(true)}
          >
            Beitrag erstellen
          </Button>
        )}
      </div>

      {isGruppeTab && trainerProfile && (
        <div className="mb-4 w-64">
          <Dropdown
            title={
              selectedGroupId
                ? (trainerProfile.groups.find((g) => g.id === selectedGroupId)
                    ?.name ?? "Gruppe auswählen")
                : "Gruppe auswählen"
            }
            values={trainerProfile.groups.map((g) => g.name)}
            openToRight
            onSelect={(i) => setSelectedGroupId(trainerProfile.groups[i].id)}
          />
        </div>
      )}

      {isGruppeTab && parentProfile && (
        <div className="mb-4 flex flex-row gap-3">
          <div className="w-48">
            <Dropdown
              title={
                selectedChildIndex !== null
                  ? (parentProfile.children?.[selectedChildIndex]
                      ?.displayName ?? "Kind auswählen")
                  : "Kind auswählen"
              }
              values={(parentProfile.children ?? []).map((c) => c.displayName)}
              openToRight
              onSelect={(i) => {
                setSelectedChildIndex(i);
                setSelectedChildGroupId(null);
              }}
            />
          </div>
          {selectedChildIndex !== null && (
            <div className="w-64">
              <Dropdown
                title={
                  selectedChildGroupId
                    ? (parentProfile.children?.[
                        selectedChildIndex
                      ]?.groups.find((g) => g.id === selectedChildGroupId)
                        ?.name ?? "Gruppe auswählen")
                    : "Gruppe auswählen"
                }
                values={(
                  parentProfile.children?.[selectedChildIndex]?.groups ?? []
                ).map((g) => g.name)}
                openToRight
                onSelect={(i) =>
                  setSelectedChildGroupId(
                    parentProfile.children![selectedChildIndex].groups[i].id,
                  )
                }
              />
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col gap-3 mb-6">
        {visiblePosts.length === 0 ? (
          <p className="text-gray-500 text-sm text-center py-8">
            {isGruppeTab && scopeId === undefined
              ? "Bitte eine Gruppe auswählen."
              : isReportedTab
                ? "Keine gemeldeten Beiträge."
                : "Keine Beiträge vorhanden."}
          </p>
        ) : (
          visiblePosts.map((post) => (
            <Post
              key={post.id}
              title={post.title}
              profilePicture={<Initials displayName={post.createdBy} />}
              userName={post.createdBy}
              showActionButtons={!isReportedTab}
              onReport={() => {
                setReportPost(post);
                setReportOpen(true);
              }}
            >
              <div>
                <p>{post.content}</p>
                {post.poll && (
                  <div className="mt-4">
                    <CheckboxList
                      title={post.poll.title}
                      onChange={() => {}}
                      elements={post.poll.options.map((opt) => ({
                        title: (
                          <span className="flex justify-between w-full">
                            <span>{opt.text}</span>
                            <span className="text-gray-400">
                              {opt.votedBy.length}
                            </span>
                          </span>
                        ),
                        checked: false,
                        showOnly: true,
                      }))}
                    />
                  </div>
                )}
              </div>
            </Post>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <Pagination
          current={currentPage}
          max={totalPages}
          onChange={setCurrentPage}
          colorVariant={ColorVariant.DEFAULT}
        />
      )}

      <CreatePostModal
        open={createOpen}
        setOpen={setCreateOpen}
        onSubmitPost={handleCreatePost}
      />

      {reportedPost && (
        <ReportPostModal
          open={reportOpen}
          setOpen={setReportOpen}
          post={reportedPost}
          onReport={() => reportPost(reportedPost.id)}
        />
      )}
    </div>
  );
}
