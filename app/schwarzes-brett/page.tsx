"use client";

import { useState, useEffect, useMemo } from "react";
import {
  loadAllPosts,
  createPost,
  updatePost,
  getPostById,
  reportPost,
  deletePost,
  getReportedPosts,
  getProfile,
  voteForOption,
  removeVote,
} from "./actions";
import { PostScope } from "@/lib/api/types";
import TabBar from "@/components/basic/tab_bar";
import Dropdown from "@/components/basic/dropdown";
import Pagination from "@/components/basic/pagination";
import Post from "@/components/bulletin_board/post";
import CreatePostModal from "@/components/bulletin_board/create_post_modal";
import ReportPostModal from "@/components/bulletin_board/report_post_modal";
import Modal from "@/components/basic/modal";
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
import type { Post as PostType, GroupPost } from "@/types/dto/Post";
import { Poll } from "@/types/dto/Poll";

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
  const [verbandPosts, setVerbandPosts] = useState<PostType[]>([]);
  const [vereinPosts, setVereinPosts] = useState<PostType[]>([]);
  const [gruppePosts, setGruppePosts] = useState<GroupPost[]>([]);
  const [reportedPosts, setReportedPosts] = useState<PostType[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [createOpen, setCreateOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportedPost, setReportPost] = useState<PostType | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [postToDelete, setPostToDelete] = useState<PostType | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [postToEdit, setPostToEdit] = useState<PostType | null>(null);

  // load user
  useEffect(() => {
    getProfile().then((p) => setProfile(p ?? null));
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
  const isGruppeTab = (isTrainer || isParent) && selectedTab === 2;

  const scope =
    selectedTab === 0
      ? PostScope.Verband
      : selectedTab === 1
        ? PostScope.Verein
        : PostScope.Gruppe;

  // Load all scopes on mount
  useEffect(() => {
    if (!profile) return;
    loadAllPosts().then(({ verband, verein, gruppe }) => {
      setVerbandPosts(verband);
      setVereinPosts(verein);
      // Deduplicate: if two children are in the same group, the same post
      // can appear multiple times — keep only one entry per (id, groupId).
      const seen = new Set<string>();
      setGruppePosts(
        gruppe.filter((p) => {
          const key = `${p.id}-${p.groupId}`;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        }),
      );
    });
    if (isTrainer) {
      getReportedPosts().then(setReportedPosts);
    }
  }, [profile, isTrainer]);

  // Active posts for current tab — gruppe filtered client-side
  const activePosts = useMemo<PostType[]>(() => {
    if (isReportedTab) return reportedPosts;
    if (selectedTab === 0) return verbandPosts;
    if (selectedTab === 1) return vereinPosts;
    if (isTrainer && selectedGroupId !== null)
      return gruppePosts.filter((p) => p.groupId === selectedGroupId);
    if (isParent) {
      const seen = new Set<number>();
      return gruppePosts.filter((p) => {
        if (selectedChildGroupId !== null && p.groupId !== selectedChildGroupId)
          return false;
        if (seen.has(p.id)) return false;
        seen.add(p.id);
        return true;
      });
    }
    return gruppePosts;
  }, [
    selectedTab,
    isReportedTab,
    isTrainer,
    isParent,
    verbandPosts,
    vereinPosts,
    gruppePosts,
    reportedPosts,
    selectedGroupId,
    selectedChildGroupId,
  ]);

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

  const totalPages = Math.max(
    1,
    Math.ceil(activePosts.length / POSTS_PER_PAGE),
  );
  const visiblePosts = activePosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE,
  );

  const trainerProfile = isTrainer ? (profile as TrainerProfile) : null;
  const parentProfile = isParent ? (profile as ParentProfile) : null;

  const applyVote = <T extends PostType>(
    posts: T[],
    postId: number,
    pollId: number,
    optionId: number,
    displayName: string,
    voted: boolean,
  ): T[] =>
    posts.map((p) =>
      p.id !== postId
        ? p
        : {
            ...p,
            polls: p.polls?.map((poll) =>
              poll.id !== pollId
                ? poll
                : {
                    ...poll,
                    options: poll.options.map((opt) =>
                      opt.id !== optionId
                        ? opt
                        : {
                            ...opt,
                            votes: voted
                              ? [...opt.votes, displayName]
                              : opt.votes.filter((v) => v !== displayName),
                          },
                    ),
                  },
            ),
          },
    );

  const applyUpdate = <T extends PostType>(
    posts: T[],
    postId: number,
    title: string,
    content: string,
  ): T[] => posts.map((p) => (p.id !== postId ? p : { ...p, title, content }));

  const handleEditPost = async (title: string, content: string) => {
    if (!postToEdit) return;
    await updatePost(postToEdit.id, { title, text: content });
    setVerbandPosts((prev) => applyUpdate(prev, postToEdit.id, title, content));
    setVereinPosts((prev) => applyUpdate(prev, postToEdit.id, title, content));
    setGruppePosts(
      (prev) => applyUpdate(prev, postToEdit.id, title, content) as GroupPost[],
    );
    setReportedPosts((prev) =>
      applyUpdate(prev, postToEdit.id, title, content),
    );
    setEditOpen(false);
    setPostToEdit(null);
  };

  const handleDeletePost = async (postId: number) => {
    await deletePost(postId);
    setVerbandPosts((prev) => prev.filter((p) => p.id !== postId));
    setVereinPosts((prev) => prev.filter((p) => p.id !== postId));
    setGruppePosts((prev) => prev.filter((p) => p.id !== postId));
    setReportedPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  const handleVote = (
    postId: number,
    pollId: number,
    optionId: number,
    voted: boolean,
  ) => {
    const name = profile?.displayName ?? "";
    setVerbandPosts((prev) =>
      applyVote(prev, postId, pollId, optionId, name, voted),
    );
    setVereinPosts((prev) =>
      applyVote(prev, postId, pollId, optionId, name, voted),
    );
    setGruppePosts(
      (prev) =>
        applyVote(prev, postId, pollId, optionId, name, voted) as GroupPost[],
    );
    if (voted) voteForOption(postId, pollId, optionId);
    else removeVote(postId, pollId, optionId);
  };

  const handleTabSelect = (i: number) => {
    setSelectedTab(i);
    setSelectedGroupId(null);
    setSelectedChildIndex(null);
    setSelectedChildGroupId(null);
  };

  const handleCreatePost = async (
    title: string,
    content: string,
    polls?: Poll[],
  ) => {
    const targetId =
      scope === PostScope.Verein
        ? profile?.club?.id
        : scope === PostScope.Gruppe
          ? ((isTrainer ? selectedGroupId : selectedChildGroupId) ?? undefined)
          : undefined;

    const created = await createPost(
      scope,
      { title, content, polls },
      targetId,
    );
    const post = await getPostById(created.id);
    if (scope === "verband") setVerbandPosts((prev) => [post, ...prev]);
    else if (scope === "verein") setVereinPosts((prev) => [post, ...prev]);
    else if (scope === "gruppe") {
      const groupId = isTrainer ? selectedGroupId : selectedChildGroupId;
      if (groupId !== null)
        setGruppePosts((prev) => [
          { ...post, groupId, childId: null },
          ...prev,
        ]);
    }
    setCreateOpen(false);
  };

  // profile could not be loaded
  if (!profile) {
    return (
      <div className="flex justify-center items-center min-h-64 text-gray-500">
        Laden...
      </div>
    );
  }

  // child user tries to see the page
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
            data-cy="create-post-btn"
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
                    ?.name ?? "Alle Gruppen")
                : "Alle Gruppen"
            }
            values={[
              "Alle Gruppen",
              ...trainerProfile.groups.map((g) => g.name),
            ]}
            openToRight
            onSelect={(i) => {
              if (i === 0) setSelectedGroupId(null);
              else setSelectedGroupId(trainerProfile.groups[i - 1].id);
            }}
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
                        ?.name ?? "Alle Gruppen")
                    : "Alle Gruppen"
                }
                values={[
                  "Alle Gruppen",
                  ...(
                    parentProfile.children?.[selectedChildIndex]?.groups ?? []
                  ).map((g) => g.name),
                ]}
                openToRight
                onSelect={(i) => {
                  if (i === 0) setSelectedChildGroupId(null);
                  else
                    setSelectedChildGroupId(
                      parentProfile.children![selectedChildIndex].groups[i - 1]
                        .id,
                    );
                }}
              />
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col gap-3 mb-6">
        {visiblePosts.length === 0 ? (
          <p className="text-gray-500 text-sm text-center py-8">
            {isReportedTab
              ? "Keine gemeldeten Beiträge."
              : "Keine Beiträge vorhanden."}
          </p>
        ) : (
          visiblePosts.map((post) => (
            <Post
              key={post.id}
              title={post.title}
              date={post.date}
              profilePicture={<Initials displayName={post.createdBy} />}
              userName={post.createdBy}
              showActionButtons={!isReportedTab}
              onReport={() => {
                setReportPost(post);
                setReportOpen(true);
              }}
              showEdit={!isReportedTab && post.creatorId === profile.userId}
              onEdit={() => {
                setPostToEdit(post);
                setEditOpen(true);
              }}
              showDelete={isTrainer || post.creatorId === profile.userId}
              onDelete={() => {
                setPostToDelete(post);
                setDeleteOpen(true);
              }}
            >
              <div>
                {isGruppeTab &&
                  (() => {
                    const groupId = (post as GroupPost).groupId;
                    const allGroups = isTrainer
                      ? (trainerProfile?.groups ?? [])
                      : selectedChildIndex !== null
                        ? (parentProfile?.children?.[selectedChildIndex]
                            ?.groups ?? [])
                        : (parentProfile?.children?.flatMap((c) => c.groups) ??
                          []);
                    const groupName = allGroups.find(
                      (g) => g.id === groupId,
                    )?.name;
                    // When parent views all posts (no child selected), show
                    // which child(ren) are in this group.
                    const childBadges =
                      isParent && selectedChildIndex === null
                        ? (parentProfile?.children ?? []).filter((c) =>
                            c.groups.some((g) => g.id === groupId),
                          )
                        : [];
                    return (
                      <div className="flex flex-wrap gap-1 mb-2">
                        {groupName && (
                          <span className="inline-block text-xs px-2 py-0.5 rounded-full bg-card text-gray-500">
                            {groupName}
                          </span>
                        )}
                        {childBadges.map((c) => (
                          <span
                            key={c.userId}
                            className="inline-block text-xs px-2 py-0.5 rounded-full bg-card text-gray-500"
                          >
                            {c.displayName}
                          </span>
                        ))}
                      </div>
                    );
                  })()}
                <p>{post.content}</p>
                {isReportedTab && post.reports && post.reports.length > 0 && (
                  <div className="mt-3 flex flex-col gap-1 border-l-2 border-warning pl-3">
                    <p className="text-xs font-semibold text-warning uppercase tracking-wide">
                      Meldungen
                    </p>
                    {post.reports.map((r) => (
                      <p key={r.report_id} className="text-sm text-gray-400">
                        {r.text ?? "—"}
                      </p>
                    ))}
                  </div>
                )}
                {post.polls && post.polls.length > 0 && (
                  <div className="mt-4 flex flex-col gap-3">
                    {post.polls.map((poll, i) => (
                      <CheckboxList
                        key={i}
                        title={poll.title}
                        onChange={({ id: optIdx, value }) =>
                          handleVote(
                            post.id,
                            poll.id,
                            poll.options[optIdx].id,
                            value,
                          )
                        }
                        elements={poll.options.map((opt) => ({
                          title: (
                            <span className="flex justify-between w-full gap-2">
                              <span className="break-all">{opt.text}</span>
                              <span
                                className="text-gray-400 cursor-default shrink-0"
                                title={
                                  opt.votes.length > 0
                                    ? opt.votes.join(", ")
                                    : undefined
                                }
                              >
                                {opt.votes.length}
                              </span>
                            </span>
                          ),
                          checked: opt.votes.includes(
                            profile?.displayName ?? "",
                          ),
                        }))}
                      />
                    ))}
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
        destination={
          scope === PostScope.Verband
            ? "Verband"
            : scope === PostScope.Verein
              ? `Verein - ${profile?.club?.name ?? ""}`
              : isTrainer
                ? (trainerProfile?.groups.find((g) => g.id === selectedGroupId)
                    ?.name ?? "Gruppe")
                : (parentProfile?.children?.[selectedChildIndex!]?.groups.find(
                    (g) => g.id === selectedChildGroupId,
                  )?.name ?? "Gruppe")
        }
      />

      <CreatePostModal
        open={editOpen}
        setOpen={setEditOpen}
        mode="edit"
        initialTitle={postToEdit?.title}
        initialContent={postToEdit?.content}
        onSubmitPost={handleEditPost}
      />

      {reportedPost && (
        <ReportPostModal
          open={reportOpen}
          setOpen={setReportOpen}
          post={reportedPost}
          onReport={async (reason) => {
            await reportPost(reportedPost.id, reason);
            setReportOpen(false);
          }}
        />
      )}

      <Modal
        open={deleteOpen}
        setOpen={setDeleteOpen}
        title="Beitrag löschen?"
        colorVariant={ColorVariant.ERROR}
        submitText="Löschen"
        onSubmit={async () => {
          if (postToDelete) await handleDeletePost(postToDelete.id);
          setPostToDelete(null);
        }}
      >
        <p className="text-sm text-gray-500">
          Dieser Beitrag wird unwiderruflich gelöscht.
        </p>
      </Modal>
    </div>
  );
}
