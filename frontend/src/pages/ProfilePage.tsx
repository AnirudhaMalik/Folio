import { useEffect, useState } from "react";
import { useDashboard } from "../hooks/useDashboard";
import { useMe } from "../hooks/useMe";
import { useUpdateYearlyGoal } from "../hooks/useUpdateYearlyGoal";
import { useLogout } from "../hooks/useLogout";
import { useUpdateProfile } from "../hooks/useUpdateProfile";
import { useGamificationStats } from "../hooks/useGamification";

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <p className="text-sm text-slate-500">{title}</p>

      <h3 className="mt-2 text-3xl font-bold text-slate-900">{value}</h3>
    </div>
  );
}

export default function ProfilePage() {
  const { data: me } = useMe();
  const { data: stats, isLoading } = useDashboard();
  const logoutMutation = useLogout();
  const updateProfileMutation = useUpdateProfile();
  const gamificationQuery = useGamificationStats();

  const [isEditingBio, setIsEditingBio] = useState(false);

  const user = me?.user;
  const [bio, setBio] = useState(user?.bio ?? "");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);

  const updateGoalMutation = useUpdateYearlyGoal();

  const [goal, setGoal] = useState(10);

  useEffect(() => {
    if (user) {
      setGoal(user.yearlyGoal);
      setBio(user.bio ?? "");
      setAvatarUrl(user.avatarUrl ?? "");
    }
  }, [user]);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 p-6">
        <div className="h-48 animate-pulse rounded-3xl bg-slate-200" />

        <div className="grid gap-4 md:grid-cols-4">
          {[...Array(4)].map((_, index) => (
            <div
              key={index}
              className="h-32 animate-pulse rounded-3xl bg-slate-200"
            />
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {[...Array(2)].map((_, index) => (
            <div
              key={index}
              className="h-32 animate-pulse rounded-3xl bg-slate-200"
            />
          ))}
        </div>

        <div className="h-40 animate-pulse rounded-3xl bg-slate-200" />
      </div>
    );
  }
  console.log("Gamification:", gamificationQuery.data);
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-2">
      {/* Header */}
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-start justify-between">
          <div className="flex gap-5">
            <div
              onClick={() => setIsAvatarModalOpen(true)}
              className="group relative h-24 w-24 cursor-pointer overflow-hidden rounded-full bg-indigo-100"
            >
              {user?.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.username}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-indigo-600">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
              )}

              <div className="absolute inset-0 hidden items-center justify-center bg-black/40 text-white group-hover:flex">
                ✏️
              </div>
            </div>

            {isAvatarModalOpen && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
                onClick={() => setIsAvatarModalOpen(false)}
              >
                <div
                  className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <h2 className="mb-4 text-xl font-semibold">Change Avatar</h2>

                  {avatarUrl && (
                    <img
                      src={avatarUrl}
                      alt="Avatar Preview"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="mx-auto mb-4 h-24 w-24 rounded-full object-cover"
                    />
                  )}

                  <input
                    type="text"
                    value={avatarUrl}
                    onChange={(e) => setAvatarUrl(e.target.value)}
                    placeholder="Paste image URL"
                    className="w-full rounded-xl border border-slate-300 p-3"
                  />

                  <div className="mt-6 flex justify-end gap-3">
                    <button
                      onClick={() => {
                        setAvatarUrl(user?.avatarUrl ?? "");
                        setIsAvatarModalOpen(false);
                      }}
                      className="rounded-lg border border-slate-300 px-4 py-2"
                    >
                      Cancel
                    </button>

                    <button
                      onClick={() =>
                        updateProfileMutation.mutate(
                          { avatarUrl },
                          {
                            onSuccess: () => {
                              setIsAvatarModalOpen(false);
                            },
                          },
                        )
                      }
                      disabled={updateProfileMutation.isPending}
                      className="rounded-lg bg-indigo-600 px-4 py-2 text-white disabled:opacity-50"
                    >
                      {updateProfileMutation.isPending ? "Saving..." : "Save"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                {user?.username}
              </h1>

              <p className="mt-1 text-slate-500">{user?.email}</p>

              <div className="mt-4">
                {!isEditingBio ? (
                  <div className="flex items-center gap-2">
                    <p className="text-slate-600">
                      {user?.bio || "No bio added yet."}
                    </p>

                    <button
                      onClick={() => setIsEditingBio(true)}
                      className="text-slate-400 transition hover:text-slate-700"
                    >
                      ✏️
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <textarea
                      rows={3}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 p-3"
                      placeholder="Tell others about yourself..."
                    />

                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          updateProfileMutation.mutate(
                            { bio },
                            {
                              onSuccess: () => {
                                setIsEditingBio(false);
                              },
                            },
                          )
                        }
                        disabled={updateProfileMutation.isPending}
                        className="rounded-lg bg-indigo-600 px-4 py-2 text-white disabled:opacity-50"
                      >
                        {updateProfileMutation.isPending ? "Saving..." : "Save"}
                      </button>

                      <button
                        onClick={() => {
                          setBio(user?.bio ?? "");
                          setIsEditingBio(false);
                        }}
                        className="rounded-lg border border-slate-300 px-4 py-2"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                  Member since{" "}
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "-"}
                </span>

                <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700">
                  Goal: {goal} books
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => logoutMutation.mutate()}
            disabled={logoutMutation.isPending}
            className="rounded-xl bg-red-600 px-4 py-2 text-white disabled:opacity-50"
          >
            {logoutMutation.isPending ? "Logging out..." : "Logout"}
          </button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {/* XP Card */}

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-indigo-400">
            Level & XP
          </p>

          <div className="flex items-end justify-between">
            <div>
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
                Current Level
              </span>

              <h2 className="mt-3 text-5xl font-bold text-slate-900">
                {gamificationQuery.data?.currentLevel ?? 1}
              </h2>

              <p className="text-slate-500">
                {gamificationQuery.data?.levelTitle ?? "Novice Reader"}
              </p>
            </div>

            <div className="text-right">
              <p className="text-sm text-slate-400">Total XP</p>

              <p className="text-4xl font-bold text-indigo-600">
                {gamificationQuery.data?.totalXP ?? 0}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-slate-500">Progress</span>

              <span className="font-medium text-indigo-600">
                {gamificationQuery.data?.totalXP ?? 0} /
                {gamificationQuery.data?.nextLevelXP ?? "MAX"}
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-indigo-600"
                style={{
                  width: `${
                    gamificationQuery.data?.nextLevelXP
                      ? Math.min(
                          (gamificationQuery.data.totalXP /
                            gamificationQuery.data.nextLevelXP) *
                            100,
                          100,
                        )
                      : 100
                  }%`,
                }}
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-indigo-50 p-4">
              <p className="text-sm text-slate-500">Current Streak</p>

              <p className="mt-2 text-2xl font-bold">
                🔥 {gamificationQuery.data?.currentStreak ?? 0}
              </p>
            </div>

            <div className="rounded-2xl bg-amber-50 p-4">
              <p className="text-sm text-slate-500">Longest Streak</p>

              <p className="mt-2 text-2xl font-bold">
                🏆 {gamificationQuery.data?.longestStreak ?? 0}
              </p>
            </div>
          </div>
        </div>

        {/* Reading Goal */}

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Reading Goal
            </h2>

            <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-600">
              {goal} books
            </span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-indigo-600"
              style={{
                width: `${Math.min(
                  ((stats?.completed ?? 0) / goal) * 100,
                  100,
                )}%`,
              }}
            />
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-slate-600">
              {stats?.completed ?? 0} completed
            </p>

            <p className="text-sm text-slate-600">
              {Math.max(goal - (stats?.completed ?? 0), 0)} remaining
            </p>
          </div>

          <div className="mt-6 flex gap-3">
            <input
              type="number"
              min={1}
              value={goal}
              onChange={(e) => setGoal(Number(e.target.value))}
              className="w-32 rounded-xl border border-slate-300 px-3 py-2"
            />

            <button
              onClick={() => updateGoalMutation.mutate(goal)}
              disabled={updateGoalMutation.isPending}
              className="rounded-xl bg-indigo-600 px-4 py-2 font-medium text-white disabled:opacity-50"
            >
              {updateGoalMutation.isPending ? "Saving..." : "Save Goal"}
            </button>
          </div>
        </div>
      </div>

      {/* Main Stats */}

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard title="Books" value={stats?.totalBooks ?? 0} />

        <StatCard title="Completed" value={stats?.completed ?? 0} />

        <StatCard title="Reading" value={stats?.reading ?? 0} />

        <StatCard title="Reviews" value={stats?.reviews ?? 0} />
      </div>

      {/* Secondary Stats */}

      <div className="grid gap-4 md:grid-cols-2">
        <StatCard title="TBR" value={stats?.tbr ?? 0} />

        <StatCard title="DNF" value={stats?.dnf ?? 0} />
      </div>
    </div>
  );
}
