import React, { useEffect, useMemo, useState } from "react";
import {
  Award,
  Trophy,
  Medal,
  Star,
  Lock,
  Search,
  RefreshCw,
  BookOpen,
  Microscope,
  FlaskConical,
  Dna,
  GraduationCap,
  Sparkles,
  ShieldCheck,
  CalendarDays,
  FileBadge,
  Target,
  Crown,
  CheckCircle2,
  Clock3,
  ArrowUpRight,
} from "lucide-react";

import {
  getAchievementOverview,
} from "../services/achievementService";

import {
  getCertificateOverview,
} from "../services/certificateService";

import CertificateGenerator from "./achievements/CertificateGenerator";

const iconMap = {
  award: Award,
  trophy: Trophy,
  medal: Medal,
  star: Star,
  book: BookOpen,
  microscope: Microscope,
  laboratory: FlaskConical,
  dna: Dna,
  graduation: GraduationCap,
  crown: Crown,
  target: Target,
  sparkles: Sparkles,
};

const categories = [
  "All",
  "Learning",
  "Academic",
  "Practical",
  "Research",
  "Special",
];

function getCategory(achievement) {
  const value = [
    achievement.category,
    achievement.code,
    achievement.name,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (/research|project|publication/.test(value)) return "Research";
  if (/practical|laboratory|specimen|lab/.test(value)) return "Practical";
  if (/academic|exam|assessment|grade|excellence/.test(value)) return "Academic";
  if (/learning|course|lesson|study|streak/.test(value)) return "Learning";

  return "Special";
}

function getIcon(achievement) {
  const key = String(achievement.icon || "award").toLowerCase();
  const Icon = iconMap[key] || Award;
  return Icon;
}

function StatCard({ icon: Icon, label, value, detail }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
          <Icon size={22} />
        </div>
        <ArrowUpRight size={17} className="text-slate-400" />
      </div>

      <p className="mt-5 text-sm text-slate-500">{label}</p>

      <h3 className="mt-1 text-3xl font-black text-slate-900">
        {value}
      </h3>

      <p className="mt-1 text-xs text-slate-400">{detail}</p>
    </div>
  );
}

function AchievementCard({ achievement }) {
  const Icon = getIcon(achievement);

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border p-5 transition hover:-translate-y-1 hover:shadow-lg ${
        achievement.earned
          ? "border-emerald-200 bg-white"
          : "border-slate-200 bg-slate-50"
      }`}
    >
      <div className="flex items-start justify-between">
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
            achievement.earned
              ? "bg-emerald-100 text-emerald-700"
              : "bg-slate-200 text-slate-400"
          }`}
        >
          <Icon size={27} />
        </div>

        {achievement.earned ? (
          <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            <CheckCircle2 size={13} />
            Earned
          </span>
        ) : (
          <span className="flex items-center gap-1 rounded-full bg-slate-200 px-3 py-1 text-xs font-bold text-slate-500">
            <Lock size={12} />
            Locked
          </span>
        )}
      </div>

      <div className="mt-5">
        <h3 className="text-base font-bold text-slate-900">
          {achievement.name}
        </h3>

        <p className="mt-2 min-h-10 text-sm leading-6 text-slate-500">
          {achievement.description || "A BIOVERSE achievement."}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-semibold text-slate-500">
          {getCategory(achievement)}
        </span>

        <span className="flex items-center gap-1 text-sm font-bold text-amber-600">
          <Star size={15} />
          {Number(achievement.points) || 0} points
        </span>
      </div>

      {achievement.earned && achievement.awardedAt && (
        <p className="mt-3 text-xs text-emerald-700">
          Earned {new Date(achievement.awardedAt).toLocaleDateString("en-GB")}
        </p>
      )}
    </article>
  );
}

function EmptyState({ title, description }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
        <Award size={30} />
      </div>

      <h3 className="mt-5 text-lg font-bold text-slate-800">
        {title}
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default function AchievementCentre() {
  const [overview, setOverview] = useState(null);
  const [certificateOverview, setCertificateOverview] = useState(null);
  const [learnerName, setLearnerName] = useState("BIOVERSE Learner");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const [achievementData, certificateData] = await Promise.all([
        getAchievementOverview(),
        getCertificateOverview(),
      ]);

      setOverview(achievementData);
      setCertificateOverview(certificateData);

      const { getCertificateUser } = await import(
        "../services/certificateService"
      );

      const user = await getCertificateUser();

      setLearnerName(
        user.user_metadata?.full_name ||
        user.user_metadata?.name ||
        user.email?.split("@")[0] ||
        "BIOVERSE Learner"
      );
    } catch (err) {
      console.error("Achievement Centre error:", err);
      setError(err.message || "Unable to load your achievements.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const achievements = overview?.achievements || [];

  const filteredAchievements = useMemo(() => {
    return achievements.filter((achievement) => {
      const matchesTab =
        activeTab === "All" ||
        (activeTab === "Earned" && achievement.earned) ||
        (activeTab === "Locked" && !achievement.earned) ||
        getCategory(achievement) === activeTab;

      const query = search.trim().toLowerCase();

      const matchesSearch =
        !query ||
        achievement.name?.toLowerCase().includes(query) ||
        achievement.description?.toLowerCase().includes(query);

      return matchesTab && matchesSearch;
    });
  }, [achievements, activeTab, search]);

  if (loading) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center">
        <RefreshCw className="animate-spin text-emerald-700" size={32} />
        <p className="mt-4 text-sm text-slate-500">
          Opening your Hall of Excellence...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
        <h2 className="font-bold text-red-800">
          Achievement Centre unavailable
        </h2>

        <p className="mt-2 text-sm text-red-700">{error}</p>

        <button
          onClick={loadData}
          className="mt-4 rounded-xl bg-red-700 px-5 py-3 text-sm font-semibold text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  const totalEarned = overview?.totalEarned || 0;
  const totalPoints = overview?.totalPoints || 0;
  const totalAvailable = overview?.totalAvailable || 0;
  const progress = overview?.completionPercentage || 0;

  return (
    <div className="space-y-7 pb-10">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-700 p-6 text-white shadow-xl sm:p-9">
        <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-24 right-32 h-64 w-64 rounded-full border-[30px] border-white/5" />

        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-widest">
              <Crown size={15} />
              HALL OF EXCELLENCE
            </span>

            <button
              onClick={loadData}
              className="rounded-xl border border-white/20 bg-white/10 p-3 hover:bg-white/20"
              aria-label="Refresh achievements"
            >
              <RefreshCw size={18} />
            </button>
          </div>

          <div className="mt-8 max-w-2xl">
            <p className="text-sm text-emerald-100">
              Your journey. Your dedication. Your achievements.
            </p>

            <h1 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">
              Excellence is <br />
              <span className="text-amber-300">earned, not given.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-emerald-50">
              Welcome to your BIOVERSE recognition space.
              Every milestone represents knowledge gained,
              skills developed and progress made.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <div className="rounded-xl border border-white/20 bg-white/10 px-5 py-3">
              <p className="text-xs text-emerald-100">LEARNER</p>
              <p className="mt-1 font-bold">{learnerName}</p>
            </div>

            <div className="rounded-xl border border-white/20 bg-white/10 px-5 py-3">
              <p className="text-xs text-emerald-100">RECOGNITION LEVEL</p>
              <p className="mt-1 font-bold">
                {totalEarned === 0
                  ? "Journey Begins"
                  : totalEarned < 5
                  ? "Rising Learner"
                  : totalEarned < 15
                  ? "Distinguished Learner"
                  : "BIOVERSE Scholar"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Award}
          label="Achievements Earned"
          value={totalEarned}
          detail={`Out of ${totalAvailable} available`}
        />

        <StatCard
          icon={Star}
          label="Achievement Points"
          value={totalPoints}
          detail="Points from earned achievements"
        />

        <StatCard
          icon={FileBadge}
          label="Certificates"
          value={certificateOverview?.totalCertificates || 0}
          detail="Your official recognitions"
        />

        <StatCard
          icon={Target}
          label="Overall Progress"
          value={`${progress}%`}
          detail="Achievement collection completed"
        />
      </section>

      {/* PROGRESS */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Your Recognition Journey
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Every achievement brings you closer to excellence.
            </p>
          </div>

          <span className="text-2xl font-black text-emerald-700">
            {progress}%
          </span>
        </div>

        <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-400 transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-3 flex justify-between text-xs text-slate-500">
          <span>{totalEarned} earned</span>
          <span>{overview?.totalLocked || 0} remaining</span>
        </div>
      </section>

      {/* ACHIEVEMENT GALLERY */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-widest text-emerald-700">
              RECOGNITION COLLECTION
            </span>

            <h2 className="mt-2 text-2xl font-black text-slate-900">
              Achievement Gallery
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Discover the milestones that define your scientific journey.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800">
            <Trophy size={17} />
            {totalEarned} unlocked
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search achievements..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
          {["All", "Earned", "Locked", ...categories.slice(1)].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                activeTab === tab
                  ? "bg-emerald-700 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {filteredAchievements.length ? (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredAchievements.map((achievement) => (
              <AchievementCard
                key={achievement.id}
                achievement={achievement}
              />
            ))}
          </div>
        ) : (
          <div className="mt-5">
            <EmptyState
              title="No achievements found"
              description="No achievement matches this selection yet. Keep learning and developing your scientific skills."
            />
          </div>
        )}
      </section>

      {/* CERTIFICATE GALLERY */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold tracking-widest text-amber-600">
              OFFICIAL RECOGNITION
            </span>

            <h2 className="mt-2 text-2xl font-black text-slate-900">
              Certificate Gallery
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Your academic accomplishments, preserved and recognised.
            </p>
          </div>

          <div className="rounded-xl bg-amber-50 px-4 py-2 text-sm font-bold text-amber-700">
            {certificateOverview?.validCertificates || 0} valid certificates
          </div>
        </div>

        {certificateOverview?.certificates?.length ? (
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {certificateOverview.certificates.map((certificate) => (
              <article
                key={certificate.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-amber-50 p-4 text-amber-600">
                    <FileBadge size={28} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-slate-900">
                      {certificate.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {certificate.discipline || "Life Sciences"}
                    </p>

                    <p className="mt-2 break-all text-xs text-slate-400">
                      {certificate.certificate_number}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span
                    className={`flex items-center gap-1 text-xs font-bold ${
                      certificate.isRevoked
                        ? "text-red-600"
                        : "text-emerald-700"
                    }`}
                  >
                    <ShieldCheck size={14} />
                    {certificate.isRevoked ? "Revoked" : "Valid"}
                  </span>

                  <button
                    onClick={() => setSelectedCertificate(certificate)}
                    className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
                  >
                    View Certificate
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-5">
            <EmptyState
              title="Your certificate journey starts here"
              description="Certificates will appear here when BIOVERSE officially awards them after verified academic or learning milestones."
            />
          </div>
        )}
      </section>

      {/* ACHIEVEMENT HISTORY */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
            <Clock3 size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Achievement History
            </h2>

            <p className="text-sm text-slate-500">
              A record of your earned milestones.
            </p>
          </div>
        </div>

        {overview?.earnedAchievements?.length ? (
          <div className="mt-5 divide-y divide-slate-100">
            {overview.earnedAchievements.map((achievement) => {
              const Icon = getIcon(achievement);

              return (
                <div
                  key={achievement.id}
                  className="flex items-center gap-4 py-4"
                >
                  <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-slate-800">
                      {achievement.name}
                    </h3>

                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                      <CalendarDays size={13} />
                      {achievement.awardedAt
                        ? new Date(achievement.awardedAt).toLocaleDateString("en-GB")
                        : "Award date unavailable"}
                    </p>
                                  <CalendarDays size={13} />
                      {achievement.awardedAt
                        ? new Date(
                            achievement.awardedAt
                          ).toLocaleDateString("en-GB")
                        : "Award date unavailable"}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="flex items-center gap-1 text-sm font-bold text-amber-600">
                      <Star size={14} />
                      {Number(achievement.points) || 0}
                    </span>

                    <CheckCircle2
                      size={18}
                      className="ml-auto mt-2 text-emerald-600"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-5">
            <EmptyState
              title="Your story is waiting to be written"
              description="As you complete verified learning milestones, your achievement history will grow here."
            />
          </div>
        )}
      </section>

      {/* CERTIFICATE PREVIEW */}
      {selectedCertificate && (
        <CertificateGenerator
          certificate={selectedCertificate}
          learnerName={learnerName}
          onClose={() => setSelectedCertificate(null)}
        />
      )}

    </div>
  );
}