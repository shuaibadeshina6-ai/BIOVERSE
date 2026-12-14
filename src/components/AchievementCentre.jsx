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
  ChevronRight,
  Gem,
} from "lucide-react";

import {
  getAchievementOverview,
} from "../services/achievementService";

import {
  getCertificateOverview,
  getCertificateUser,
} from "../services/certificateService";

import CertificateGenerator from "./achievements/CertificateGenerator";

// ============================================
// ICONS AND CATEGORIES
// ============================================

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
  return iconMap[key] || Award;
}

function formatNumber(value) {
  return Number(value || 0).toLocaleString();
}

// ============================================
// STAT CARD
// ============================================

function StatCard({ icon: Icon, label, value, detail, accent }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5">
      <div className="flex items-center justify-between">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${accent}`}
        >
          <Icon size={21} />
        </div>

        <ArrowUpRight size={17} className="text-slate-300" />
      </div>

      <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>

      <h3 className="mt-1 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
        {value}
      </h3>

      <p className="mt-1 text-xs text-slate-400">
        {detail}
      </p>
    </div>
  );
}

// ============================================
// ACHIEVEMENT CARD
// ============================================

function AchievementCard({ achievement }) {
  const Icon = getIcon(achievement);
  const earned = Boolean(achievement.earned);

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border p-4 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-5 ${
        earned
          ? "border-amber-200/80 bg-white"
          : "border-slate-200 bg-slate-50/80"
      }`}
    >
      {earned && (
        <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-amber-100/50 blur-2xl" />
      )}

      <div className="relative flex items-start justify-between gap-3">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition duration-300 group-hover:scale-105 ${
            earned
              ? "bg-gradient-to-br from-amber-100 to-yellow-50 text-amber-700"
              : "bg-slate-200 text-slate-400"
          }`}
        >
          <Icon size={27} />
        </div>

        {earned ? (
          <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
            <CheckCircle2 size={12} />
            Earned
          </span>
        ) : (
          <span className="flex items-center gap-1 rounded-full bg-slate-200 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
            <Lock size={11} />
            Locked
          </span>
        )}
      </div>

      <div className="relative mt-5">
        <h3 className="text-base font-extrabold leading-snug text-slate-900">
          {achievement.name}
        </h3>

        <p className="mt-2 min-h-[48px] text-sm leading-6 text-slate-500">
          {achievement.description || "A BIOVERSE achievement."}
        </p>
      </div>

      <div className="relative mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
        <span className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
          {getCategory(achievement)}
        </span>

        <span className="flex items-center gap-1 text-sm font-extrabold text-amber-600">
          <Star size={15} fill="currentColor" />
          {formatNumber(achievement.points)} XP
        </span>
      </div>

      {earned && achievement.awardedAt && (
        <div className="relative mt-3 flex items-center gap-1.5 text-xs font-medium text-emerald-700">
          <CalendarDays size={13} />

          Earned{" "}
          {new Date(achievement.awardedAt).toLocaleDateString("en-GB")}
        </div>
      )}
    </article>
  );
}

// ============================================
// EMPTY STATE
// ============================================

function EmptyState({ title, description }) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center sm:px-8">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
        <Award size={30} />
      </div>

      <h3 className="mt-5 text-lg font-extrabold text-slate-800">
        {title}
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
}

// ============================================
// SECTION HEADING
// ============================================

function SectionHeading({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="flex items-start gap-3">
      {Icon && (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
          <Icon size={21} />
        </div>
      )}

      <div className="min-w-0">
        {eyebrow && (
          <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-emerald-700">
            {eyebrow}
          </p>
        )}

        <h2 className="mt-1 text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
          {title}
        </h2>

        {description && (
          <p className="mt-1 text-sm leading-6 text-slate-500">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

// ============================================
// MAIN ACHIEVEMENT CENTRE
// ============================================

export default function AchievementCentre() {
  const [overview, setOverview] = useState(null);
  const [certificateOverview, setCertificateOverview] = useState(null);
  const [learnerName, setLearnerName] = useState("BIOVERSE Learner");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  // ==========================================
  // LOAD EXISTING DATA
  // ==========================================

  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const [
        achievementData,
        certificateData,
        user,
      ] = await Promise.all([
        getAchievementOverview(),
        getCertificateOverview(),
        getCertificateUser(),
      ]);

      setOverview(achievementData);
      setCertificateOverview(certificateData);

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

  // ==========================================
  // ACHIEVEMENT FILTERING
  // ==========================================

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

  // ==========================================
  // LOADING STATE
  // ==========================================

  if (loading) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50">
          <RefreshCw
            className="animate-spin text-emerald-700"
            size={30}
          />
        </div>

        <h2 className="mt-5 text-lg font-extrabold text-slate-800">
          Preparing your achievements
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Opening your Hall of Excellence...
        </p>
      </div>
    );
  }

  // ==========================================
  // ERROR STATE
  // ==========================================

  if (error) {
    return (
      <div className="rounded-3xl border border-red-200 bg-red-50 p-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-700">
          <Award size={25} />
        </div>

        <h2 className="mt-4 font-extrabold text-red-800">
          Achievement Centre unavailable
        </h2>

        <p className="mt-2 text-sm leading-6 text-red-700">
          {error}
        </p>

        <button
          onClick={loadData}
          className="mt-5 flex items-center gap-2 rounded-xl bg-red-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-800"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  // ==========================================
  // REAL USER STATISTICS
  // ==========================================

  const totalEarned = overview?.totalEarned || 0;
  const totalPoints = overview?.totalPoints || 0;
  const totalAvailable = overview?.totalAvailable || 0;
  const progress = overview?.completionPercentage || 0;

  const totalCertificates =
    certificateOverview?.totalCertificates || 0;

  const validCertificates =
    certificateOverview?.validCertificates || 0;

  const recognitionLevel =
    totalEarned === 0
      ? "Journey Begins"
      : totalEarned < 5
      ? "Rising Learner"
      : totalEarned < 15
      ? "Distinguished Learner"
      : "BIOVERSE Scholar";

  // ==========================================
  // MAIN LAYOUT
  // ==========================================

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 pb-12">

      {/* ====================================== */}
      {/* HEADER */}
      {/* ====================================== */}

      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-900 text-amber-300 shadow-md">
            <Trophy size={22} />
          </div>

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-emerald-700">
              BIOVERSE SCIENTIFIC KNOWLEDGE
            </p>

            <h1 className="text-lg font-black tracking-wide text-slate-900">
              ACHIEVEMENTS
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-2">
          <Crown size={15} className="text-amber-600" />

          <span className="text-xs font-bold text-amber-800">
            {recognitionLevel}
          </span>
        </div>
      </header>

      {/* ====================================== */}
      {/* HERO */}
      {/* ====================================== */}

      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#063f36] via-[#07594b] to-[#087d6b] p-5 text-white shadow-xl sm:p-8 lg:p-10">

        {/* Decorative scientific pattern */}

        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[35px] border-white/[0.05]" />

        <div className="pointer-events-none absolute -right-4 top-20 h-52 w-52 rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full border-[25px] border-white/[0.04]" />

        <div className="pointer-events-none absolute right-16 top-16 hidden opacity-10 sm:block">
          <Dna size={120} strokeWidth={0.7} />
        </div>

        <div className="relative z-10">

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-extrabold tracking-[0.18em] text-emerald-50">
              <Gem size={14} className="text-amber-300" />
              YOUR HALL OF EXCELLENCE
            </span>

            <button
              onClick={loadData}
              aria-label="Refresh achievements"
              className="rounded-xl border border-white/20 bg-white/10 p-3 transition hover:bg-white/20"
            >
              <RefreshCw size={17} />
            </button>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">

            <div>
              <p className="text-sm font-medium text-emerald-100">
                Welcome back, {learnerName}.
              </p>

              <h2 className="mt-3 max-w-xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Your Research
                <span className="block text-[#E9C46A]">
                  Journey.
                </span>
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-emerald-50/90 sm:text-base">
                Every milestone tells a story of curiosity,
                dedication and scientific discovery.
                Keep learning. Keep growing. Keep achieving.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                  <Trophy size={17} className="text-amber-300" />

                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-emerald-100">
                      Recognition level
                    </p>

                    <p className="text-sm font-extrabold">
                      {recognitionLevel}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                  <Star size={17} className="text-amber-300" />

                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-emerald-100">
                      Total achievement XP
                    </p>

                    <p className="text-sm font-extrabold">
                      {formatNumber(totalPoints)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievement emblem */}

            <div className="flex justify-center lg:justify-end">
              <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-amber-300/30 bg-gradient-to-br from-amber-200/20 to-white/5 shadow-[0_0_60px_rgba(233,196,106,0.12)] sm:h-56 sm:w-56">
                <div className="absolute inset-3 rounded-full border border-amber-200/30" />

                <div className="absolute inset-7 rounded-full border border-white/10" />

                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#F5D98A] via-[#DDA15E] to-[#A66B29] text-emerald-950 shadow-xl sm:h-32 sm:w-32">
                  <div className="text-center">
                    <BookOpen size={42} className="mx-auto" />

                    <p className="mt-1 text-[9px] font-black tracking-[0.2em]">
                      BIOVERSE
                    </p>
                  </div>
                </div>

                <div className="absolute -bottom-2 rounded-full border border-amber-200/40 bg-[#063f36] px-5 py-2 text-xs font-extrabold tracking-widest text-amber-200">
                  SCHOLARSHIP
                </div>
              </div>
            </div>

          </div>

          {/* Progress */}

          <div className="mt-10 rounded-2xl border border-white/15 bg-black/10 p-5 sm:p-6">

            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-100">
                  Achievement progress
                </p>

                <h3 className="mt-2 text-3xl font-black">
                  {progress}%
                </h3>
              </div>

              <div className="text-right">
                <p className="text-xs text-emerald-100">
                  Achievements unlocked
                </p>

                <p className="text-lg font-extrabold text-amber-200">
                  {totalEarned} / {totalAvailable}
                </p>
              </div>
            </div>

            <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#E9C46A] to-[#F8E7A1] transition-all duration-700"
                style={{
                  width: `${Math.min(100, Math.max(0, progress))}%`,
                }}
              />
            </div>

            <div className="mt-3 flex justify-between text-[11px] text-emerald-100">
              <span>{totalEarned} earned</span>

              <span>
                {overview?.totalLocked || 0} remaining
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* ====================================== */}
      {/* STATISTICS */}
      {/* ====================================== */}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-emerald-700">
              YOUR PERFORMANCE
            </p>

            <h2 className="mt-1 text-xl font-black text-slate-900">
              Recognition Overview
            </h2>
          </div>

                   <Sparkles size={21} className="text-amber-500" />
        </div>

        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <StatCard
            icon={Trophy}
            label="Unlocked"
            value={formatNumber(totalEarned)}
            detail={`Out of ${formatNumber(totalAvailable)} achievements`}
            accent="bg-amber-50 text-amber-600"
          />

          <StatCard
            icon={Star}
            label="Total XP"
            value={formatNumber(totalPoints)}
            detail="Earned achievement points"
            accent="bg-emerald-50 text-emerald-700"
          />

          <StatCard
            icon={FileBadge}
            label="Certificates"
            value={formatNumber(totalCertificates)}
            detail="Official recognitions"
            accent="bg-blue-50 text-blue-700"
          />

          <StatCard
            icon={Target}
            label="Completion"
            value={`${progress}%`}
            detail="Achievement progress"
            accent="bg-purple-50 text-purple-700"
          />
        </div>
      </section>

      {/* ====================================== */}
      {/* ACHIEVEMENT GALLERY */}
      {/* ====================================== */}

      <section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionHeading
            eyebrow="YOUR COLLECTION"
            title="Achievement Gallery"
            description="Explore the milestones of your scientific journey."
            icon={Award}
          />

          <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2">
            <Trophy size={16} className="text-amber-600" />

            <span className="text-xs font-extrabold text-amber-800">
              {totalEarned} unlocked
            </span>
          </div>
        </div>

        {/* Search */}

        <div className="relative mt-6">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search achievements..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10"
          />
        </div>

        {/* Filters */}

        <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
          {[
            "All",
            "Earned",
            "Locked",
            ...categories.slice(1),
          ].map((tab) => {
            const active = activeTab === tab;

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-bold transition duration-200 ${
                  active
                    ? "bg-[#055245] text-white shadow-md shadow-emerald-900/15"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-400 hover:text-emerald-800"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Achievement cards */}

        {filteredAchievements.length ? (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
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

      {/* ====================================== */}
      {/* CERTIFICATE GALLERY */}
      {/* ====================================== */}

      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-amber-50/40 p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionHeading
            eyebrow="OFFICIAL RECOGNITION"
            title="Certificate Gallery"
            description="Your academic accomplishments, preserved and recognised."
            icon={FileBadge}
          />

          <div className="rounded-full border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800">
            {formatNumber(validCertificates)} valid
          </div>
        </div>

        {certificateOverview?.certificates?.length ? (
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {certificateOverview.certificates.map((certificate) => (
              <article
                key={certificate.id}
                className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 to-yellow-50 text-amber-700">
                    <FileBadge size={28} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-extrabold text-slate-900">
                      {certificate.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {certificate.discipline || "Life Sciences"}
                    </p>

                    <p className="mt-2 break-all text-[10px] font-medium text-slate-400">
                      {certificate.certificate_number}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span
                    className={`flex items-center gap-1.5 text-xs font-bold ${
                      certificate.isRevoked
                        ? "text-red-600"
                        : "text-emerald-700"
                    }`}
                  >
                    <ShieldCheck size={15} />
                    {certificate.isRevoked ? "Revoked" : "Valid"}
                  </span>

                  <button
                    onClick={() => setSelectedCertificate(certificate)}
                    className="flex items-center gap-2 rounded-xl bg-[#055245] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#034238]"
                  >
                    View Certificate
                    <ChevronRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6">
            <EmptyState
              title="Your certificate journey starts here"
              description="Certificates will appear here when BIOVERSE officially awards them after verified academic or learning milestones."
            />
          </div>
        )}
      </section>

      {/* ====================================== */}
      {/* ACHIEVEMENT HISTORY */}
      {/* ====================================== */}

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <SectionHeading
          eyebrow="YOUR MILESTONES"
          title="Achievement History"
          description="A record of your earned milestones."
          icon={Clock3}
        />

        {overview?.earnedAchievements?.length ? (
          <div className="mt-6 divide-y divide-slate-100">
            {overview.earnedAchievements.map((achievement) => {
              const Icon = getIcon(achievement);

              return (
                <div
                  key={achievement.id}
                  className="flex items-center gap-3 py-4 sm:gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Icon size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-extrabold text-slate-800">
                      {achievement.name}
                    </h3>

                    <p className="mt-1 flex items-center gap-1 text-[11px] text-slate-400">
                      <CalendarDays size={12} />

                      {achievement.awardedAt
                        ? new Date(
                            achievement.awardedAt
                          ).toLocaleDateString("en-GB")
                        : "Award date unavailable"}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <span className="flex items-center justify-end gap-1 text-sm font-extrabold text-amber-600">
                      <Star size={14} fill="currentColor" />
                      {formatNumber(achievement.points)}
                    </span>

                    <CheckCircle2
                      size={17}
                      className="ml-auto mt-2 text-emerald-600"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-6">
            <EmptyState
              title="Your story is waiting to be written"
              description="As you complete verified learning milestones, your achievement history will grow here."
            />
          </div>
        )}
      </section>

      {/* ====================================== */}
      {/* CERTIFICATE PREVIEW */}
      {/* ====================================== */}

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
  