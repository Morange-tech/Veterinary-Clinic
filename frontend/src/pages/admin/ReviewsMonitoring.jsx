import { useState, useMemo } from "react";
import { Star, Search, MessageSquare, ThumbsUp, ThumbsDown, Building2, User, Filter, TrendingUp, AlertCircle, CheckCircle } from "lucide-react";
import DashboardLayout from "../../components/dashboard/admin/DashboardLayout";

/* ─── Mock Data ─────────────────────────────────────────────────────────── */
const ALL_REVIEWS = [
  // Client reviews about the platform / clinics
  {
    id: 1, type: "client", author: "Jean-Pierre Mbarga", avatar: null, initials: "JM",
    rating: 5, date: "2025-06-20", clinic: "VetCare Akwa",
    category: "platform",
    title: "Excellent service !",
    comment: "La plateforme est très facile à utiliser. J'ai pu prendre rendez-vous pour mon chien en moins de 2 minutes. Je recommande vivement !",
    status: "published", helpful: 12, notHelpful: 0,
  },
  {
    id: 2, type: "client", author: "Marie-Claire Ngo", avatar: null, initials: "MN",
    rating: 4, date: "2025-06-18", clinic: "VetCare Bonanjo",
    category: "platform",
    title: "Très bonne expérience",
    comment: "L'interface est claire et les rappels de rendez-vous par SMS sont très pratiques. Seul bémol : le paiement en ligne pourrait être plus rapide.",
    status: "published", helpful: 8, notHelpful: 1,
  },
  {
    id: 3, type: "client", author: "Patrick Essama", avatar: null, initials: "PE",
    rating: 2, date: "2025-06-15", clinic: "VetCare Yaoundé Centre",
    category: "issue",
    title: "Problème de connexion récurrent",
    comment: "Je n'arrive pas à me connecter sur mobile depuis 3 jours. L'application se ferme toute seule. Merci de régler ce bug rapidement.",
    status: "flagged", helpful: 5, notHelpful: 0,
  },
  {
    id: 4, type: "client", author: "Sylvie Ateba", avatar: null, initials: "SA",
    rating: 5, date: "2025-06-14", clinic: "VetCare Bafoussam",
    category: "clinic",
    title: "Vétérinaire très compétent",
    comment: "Le Dr Kamga est vraiment professionnel. Mon chat se portait mal et grâce à cette plateforme, j'ai pu avoir un rendez-vous le jour même.",
    status: "published", helpful: 20, notHelpful: 0,
  },
  {
    id: 5, type: "client", author: "Bruno Nguekam", avatar: null, initials: "BN",
    rating: 1, date: "2025-06-12", clinic: "VetCare Limbe",
    category: "issue",
    title: "Commande jamais reçue",
    comment: "J'ai commandé des croquettes il y a 10 jours et je n'ai rien reçu. Le support ne répond pas. Très déçu par ce service.",
    status: "flagged", helpful: 3, notHelpful: 0,
  },
  {
    id: 6, type: "client", author: "Cécile Fouda", avatar: null, initials: "CF",
    rating: 4, date: "2025-06-10", clinic: "VetCare Akwa",
    category: "platform",
    title: "Application intuitive",
    comment: "Navigation fluide, suivi des ordonnances en temps réel. Il manque juste une fonctionnalité de chat avec le vétérinaire.",
    status: "published", helpful: 7, notHelpful: 2,
  },
  {
    id: 7, type: "client", author: "Alain Tchidem", avatar: null, initials: "AT",
    rating: 3, date: "2025-06-08", clinic: "VetCare Bamenda",
    category: "suggestion",
    title: "Suggestion : ajouter un historique",
    comment: "Ce serait bien d'avoir un historique complet des consultations avec les diagnostics et traitements. Pour l'instant il faut retrouver les PDF.",
    status: "published", helpful: 14, notHelpful: 0,
  },
  {
    id: 8, type: "client", author: "Nadège Mbela", avatar: null, initials: "NM",
    rating: 5, date: "2025-06-05", clinic: "VetCare Bonanjo",
    category: "clinic",
    title: "Parfait !",
    comment: "Équipe soignante très à l'écoute. Mon chien a été opéré et le suivi post-opératoire via l'appli était rassurant. Merci !",
    status: "published", helpful: 18, notHelpful: 1,
  },
  {
    id: 9, type: "client", author: "Roger Owono", avatar: null, initials: "RO",
    rating: 2, date: "2025-06-03", clinic: "VetCare Yaoundé Centre",
    category: "issue",
    title: "Délais d'attente trop longs",
    comment: "Le rendez-vous était fixé à 10h, on m'a reçu à 12h30. La plateforme ne reflète pas la réalité des disponibilités de la clinique.",
    status: "pending", helpful: 6, notHelpful: 3,
  },
  {
    id: 10, type: "client", author: "Hortense Biyong", avatar: null, initials: "HB",
    rating: 4, date: "2025-05-30", clinic: "VetCare Bafoussam",
    category: "platform",
    title: "Bonne application globalement",
    comment: "Simple et efficace. J'apprécierais une version desktop plus poussée pour gérer mes 3 animaux facilement.",
    status: "published", helpful: 9, notHelpful: 1,
  },

  // Clinic reviews about the platform (from managers)
  {
    id: 11, type: "clinic", author: "VetCare Akwa", avatar: null, initials: "VA",
    rating: 5, date: "2025-06-22", clinic: "VetCare Akwa",
    category: "platform",
    title: "Excellent outil de gestion",
    comment: "Depuis que nous utilisons cette plateforme, le nombre de rendez-vous manqués a chuté de 40%. Les rappels automatiques font vraiment la différence.",
    status: "published", helpful: 25, notHelpful: 0,
  },
  {
    id: 12, type: "clinic", author: "VetCare Bonanjo", avatar: null, initials: "VB",
    rating: 3, date: "2025-06-17", clinic: "VetCare Bonanjo",
    category: "suggestion",
    title: "Besoin d'un module de comptabilité",
    comment: "La gestion des rendez-vous est parfaite mais nous avons besoin d'un module comptabilité intégré pour éviter de jongler entre plusieurs outils.",
    status: "published", helpful: 11, notHelpful: 0,
  },
  {
    id: 13, type: "clinic", author: "VetCare Yaoundé Centre", avatar: null, initials: "VY",
    rating: 4, date: "2025-06-13", clinic: "VetCare Yaoundé Centre",
    category: "platform",
    title: "Bonne plateforme, quelques améliorations à prévoir",
    comment: "Le tableau de bord admin est très complet. On aimerait pouvoir personnaliser les créneaux horaires de manière plus fine et exporter les données en Excel.",
    status: "published", helpful: 8, notHelpful: 2,
  },
  {
    id: 14, type: "clinic", author: "VetCare Limbe", avatar: null, initials: "VL",
    rating: 2, date: "2025-06-09", clinic: "VetCare Limbe",
    category: "issue",
    title: "Bug sur le module de stock",
    comment: "Le stock des produits ne se met pas à jour correctement après une vente. Nous avons eu des ruptures non signalées. Besoin d'un correctif urgent.",
    status: "flagged", helpful: 4, notHelpful: 0,
  },
  {
    id: 15, type: "clinic", author: "VetCare Bamenda", avatar: null, initials: "VBa",
    rating: 5, date: "2025-06-01", clinic: "VetCare Bamenda",
    category: "platform",
    title: "Vraiment satisfait",
    comment: "Notre chiffre d'affaires a augmenté de 25% depuis l'adoption de la plateforme. La visibilité en ligne et la gestion des ordonnances numériques sont des atouts majeurs.",
    status: "published", helpful: 30, notHelpful: 0,
  },
  {
    id: 16, type: "clinic", author: "VetCare Bafoussam", avatar: null, initials: "VBf",
    rating: 4, date: "2025-05-28", clinic: "VetCare Bafoussam",
    category: "suggestion",
    title: "Améliorer les notifications",
    comment: "Il serait utile d'avoir des notifications push sur mobile pour les managers quand un rendez-vous d'urgence est créé. Actuellement on reçoit seulement des emails.",
    status: "published", helpful: 13, notHelpful: 1,
  },
];

/* ─── Helpers ────────────────────────────────────────────────────────────── */
const CATEGORIES = ["all", "platform", "clinic", "issue", "suggestion"];
const TYPES      = ["all", "client", "clinic"];
const RATINGS    = ["all", "5", "4", "3", "2", "1"];

const STATUS_CONFIG = {
  published: { label: "Published",  bg: "bg-emerald-100 text-emerald-700" },
  pending:   { label: "Pending",    bg: "bg-amber-100 text-amber-700" },
  flagged:   { label: "Flagged",    bg: "bg-red-100 text-red-700" },
};

const CATEGORY_CONFIG = {
  platform:   { label: "Platform",   bg: "bg-teal-100 text-teal-700" },
  clinic:     { label: "Clinic",     bg: "bg-blue-100 text-blue-700" },
  issue:      { label: "Issue",      bg: "bg-red-100 text-red-700" },
  suggestion: { label: "Suggestion", bg: "bg-violet-100 text-violet-700" },
};

function StarRow({ rating, size = 14 }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={size}
          strokeWidth={1.5}
          className={s <= rating ? "fill-amber-400 text-amber-400" : "fill-slate-100 text-slate-200"}
        />
      ))}
    </div>
  );
}

function Avatar({ initials, type }) {
  const bg = type === "clinic" ? "bg-blue-100 text-blue-700" : "bg-teal-100 text-teal-700";
  return (
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold text-sm ${bg}`}>
      {initials}
    </div>
  );
}

function ReviewCard({ review }) {
  const statusCfg   = STATUS_CONFIG[review.status]   ?? STATUS_CONFIG.pending;
  const categoryCfg = CATEGORY_CONFIG[review.category] ?? CATEGORY_CONFIG.platform;
  return (
    <div className={`bg-white rounded-2xl border p-5 flex flex-col gap-3 hover:shadow-md transition-shadow ${review.status === "flagged" ? "border-red-200" : "border-slate-100"}`}>
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar initials={review.initials} type={review.type} />
          <div className="min-w-0">
            <p className="font-semibold text-sm text-slate-900 truncate">{review.author}</p>
            <p className="text-xs text-slate-400">{review.date} · {review.clinic}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${categoryCfg.bg}`}>{categoryCfg.label}</span>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${statusCfg.bg}`}>{statusCfg.label}</span>
        </div>
      </div>

      {/* Stars + title */}
      <div>
        <StarRow rating={review.rating} />
        <p className="font-bold text-slate-900 mt-1.5">{review.title}</p>
      </div>

      {/* Comment */}
      <p className="text-sm text-slate-600 leading-relaxed">{review.comment}</p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-50">
        <div className="flex items-center gap-1">
          {review.type === "clinic"
            ? <Building2 size={13} strokeWidth={2} className="text-blue-400" />
            : <User size={13} strokeWidth={2} className="text-teal-400" />
          }
          <span className="text-xs text-slate-400 font-medium capitalize">{review.type} review</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <ThumbsUp size={12} strokeWidth={2} className="text-emerald-500" /> {review.helpful}
          </span>
          <span className="flex items-center gap-1">
            <ThumbsDown size={12} strokeWidth={2} className="text-red-400" /> {review.notHelpful}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── Stat Card ──────────────────────────────────────────────────────────── */
function StatCard({ icon: Icon, label, value, sub, color }) {
  const colors = {
    teal:   "bg-teal-50 text-teal-600 border-teal-100",
    amber:  "bg-amber-50 text-amber-600 border-amber-100",
    blue:   "bg-blue-50 text-blue-600 border-blue-100",
    red:    "bg-red-50 text-red-600 border-red-100",
    violet: "bg-violet-50 text-violet-600 border-violet-100",
  };
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
      <div className={`p-3 rounded-xl border ${colors[color]}`}>
        <Icon size={22} strokeWidth={2} />
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
        <p className="text-sm font-medium text-slate-500">{label}</p>
        {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

/* ─── Filter Pill ────────────────────────────────────────────────────────── */
function Pill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-3.5 py-1.5 rounded-xl text-sm font-medium transition-all border ${
        active
          ? "bg-teal-600 text-white border-teal-600 shadow-sm"
          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
      }`}
    >
      {label}
    </button>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
export default function ReviewsMonitoring() {
  const [search, setSearch]         = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [catFilter,  setCatFilter]  = useState("all");
  const [ratingFilter, setRating]   = useState("all");
  const [statusFilter, setStatus]   = useState("all");

  /* Stats */
  const total      = ALL_REVIEWS.length;
  const avgRating  = (ALL_REVIEWS.reduce((s, r) => s + r.rating, 0) / total).toFixed(1);
  const flagged    = ALL_REVIEWS.filter((r) => r.status === "flagged").length;
  const issues     = ALL_REVIEWS.filter((r) => r.category === "issue").length;
  const suggestions = ALL_REVIEWS.filter((r) => r.category === "suggestion").length;

  const filtered = useMemo(() => {
    return ALL_REVIEWS.filter((r) => {
      const term = search.toLowerCase();
      const matchSearch =
        !term ||
        r.author.toLowerCase().includes(term) ||
        r.title.toLowerCase().includes(term) ||
        r.comment.toLowerCase().includes(term) ||
        r.clinic.toLowerCase().includes(term);
      const matchType   = typeFilter === "all"   || r.type     === typeFilter;
      const matchCat    = catFilter  === "all"   || r.category === catFilter;
      const matchRating = ratingFilter === "all" || r.rating   === Number(ratingFilter);
      const matchStatus = statusFilter === "all" || r.status   === statusFilter;
      return matchSearch && matchType && matchCat && matchRating && matchStatus;
    });
  }, [search, typeFilter, catFilter, ratingFilter, statusFilter]);

  return (
    <DashboardLayout>
      <div className="w-full space-y-6">

        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-100 text-amber-600">
              <Star size={24} strokeWidth={2} />
            </div>
            Reviews & Feedback
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            All client and clinic feedback — use it to continuously improve the platform.
          </p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <StatCard icon={MessageSquare} label="Total Reviews"  value={total}       color="teal"   />
          <StatCard icon={Star}          label="Avg. Rating"    value={avgRating}   color="amber"  sub="out of 5" />
          <StatCard icon={Building2}     label="Issues Raised"  value={issues}      color="red"    />
          <StatCard icon={TrendingUp}    label="Suggestions"    value={suggestions} color="violet" />
          <StatCard icon={AlertCircle}   label="Flagged"        value={flagged}     color="red"    sub="need attention" />
        </div>

        {/* Toolbar */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 space-y-3">
          {/* Row 1 — search */}
          <div className="relative">
            <Search size={16} strokeWidth={2} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by author, clinic, keyword…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </div>

          {/* Row 2 — filters */}
          <div className="flex flex-wrap gap-2 items-center">
            <Filter size={14} strokeWidth={2} className="text-slate-400 shrink-0" />

            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Type:</span>
            {TYPES.map((t) => (
              <Pill key={t} label={t === "all" ? "All" : t === "client" ? "Clients" : "Clinics"} active={typeFilter === t} onClick={() => setTypeFilter(t)} />
            ))}

            <span className="w-px h-5 bg-slate-200 mx-1" />

            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Category:</span>
            {CATEGORIES.map((c) => (
              <Pill key={c} label={c === "all" ? "All" : CATEGORY_CONFIG[c]?.label ?? c} active={catFilter === c} onClick={() => setCatFilter(c)} />
            ))}

            <span className="w-px h-5 bg-slate-200 mx-1" />

            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Stars:</span>
            {RATINGS.map((r) => (
              <Pill key={r} label={r === "all" ? "All" : `${"★".repeat(Number(r))}`} active={ratingFilter === r} onClick={() => setRating(r)} />
            ))}

            <span className="w-px h-5 bg-slate-200 mx-1" />

            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Status:</span>
            {["all", "published", "pending", "flagged"].map((s) => (
              <Pill key={s} label={s === "all" ? "All" : STATUS_CONFIG[s]?.label ?? s} active={statusFilter === s} onClick={() => setStatus(s)} />
            ))}
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Showing <span className="font-semibold text-slate-800">{filtered.length}</span> of {total} reviews
          </p>
          {filtered.filter((r) => r.status === "flagged").length > 0 && (
            <span className="flex items-center gap-1.5 text-xs font-semibold text-red-600 bg-red-50 border border-red-100 px-3 py-1.5 rounded-xl">
              <AlertCircle size={13} strokeWidth={2} />
              {filtered.filter((r) => r.status === "flagged").length} flagged review{filtered.filter((r) => r.status === "flagged").length > 1 ? "s" : ""} in view
            </span>
          )}
        </div>

        {/* Cards Grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 bg-white rounded-2xl border border-slate-100 text-slate-400">
            <MessageSquare size={40} strokeWidth={1.5} className="mb-3 opacity-40" />
            <p className="text-sm font-medium">No reviews match your filters</p>
            <p className="text-xs mt-1">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
