import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, Calendar, Package } from "lucide-react";

import EmptyState from "../../../components/ui/EmptyState";
import { SkeletonPage, SkeletonList } from "../../../components/ui/Skeleton";
import StatusBadge from "../../../components/shop/StatusBadge";
import { getOrders } from "../../../api/orderApi";
import { useAuth } from "../../../auth/useAuth";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import Pagination from "../../../components/ui/Pagination";
import PageMeta from "../../../components/seo/PageMeta";

export default function Orders() {
  const navigate = useNavigate(); // ✅ FIXED: Importation et initialisation du hook de navigation
  const { user, loading: authLoading } = useAuth(); // ✅ Récupération de l'état d'authentification global

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const totalPages = Math.ceil(orders.length / pageSize) || 1;
  const paginatedOrders = orders.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => {
    // Si l'application charge encore la session utilisateur, on attend
    if (authLoading || !user) return;

    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        const data = await getOrders();
        if (!cancelled) setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load orders", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [authLoading, user]);

  // Écran d'attente pendant la vérification de session ou le chargement de l'API
  if (authLoading || loading) {
    return <SkeletonPage statCount={0}><SkeletonList count={4} /></SkeletonPage>;
  }

  // État vide si l'utilisateur connecté n'a encore passé aucune commande
  if (orders.length === 0) {
    return (
      <div className="bg-slate-50 min-h-screen flex justify-center items-center px-6">
        <EmptyState
          type="order"
          title="No orders yet"
          description="Your orders will appear here after checkout."
          primaryAction={{
            label: "Visit shop",
            onClick: () => navigate("/shop"),
          }}
        />
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <PageMeta title="My orders" description="View and track your orders." />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <Breadcrumbs items={[{ label: "Shop", href: "/shop" }, { label: "My orders" }]} />

        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="text-4xl lg:text-5xl font-black text-slate-900">
              My orders
            </h1>
            <p className="text-slate-500 mt-2 text-sm">
              Logged in as <span className="font-semibold text-slate-700">{user?.name || user?.full_name}</span>
            </p>
          </div>
          <span className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-2xl font-bold text-sm border border-emerald-200">
            {orders.length} {orders.length === 1 ? "Order" : "Orders"} total
          </span>
        </div>

        <div className="space-y-4">
          {paginatedOrders.map((order) => (
            <OrderRow key={order.id} order={order} />
          ))}
        </div>

        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}

function OrderRow({ order }) {
  const itemsCount = order.items_count ?? order.items?.length ?? 0;
  const date = order.created_at ? new Date(order.created_at) : null;
  const dateLabel = date
    ? date.toLocaleDateString(undefined, {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "—";

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg transition p-6 sm:p-8">
      <div className="grid sm:grid-cols-[1fr_auto] gap-6 items-center">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
            <Package className="text-emerald-600" size={22} />
          </div>
          <div className="min-w-0">
            <h2 className="text-2xl font-black text-slate-900">#{order.id}</h2>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-2 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <Calendar size={15} />
                {dateLabel}
              </span>
              <span>
                {itemsCount} {itemsCount === 1 ? "item" : "items"}
              </span>
              <StatusBadge status={order.status} size="sm" />
            </div>
          </div>
        </div>
        <div className="text-right sm:text-right text-left">
          <p className="text-xs text-slate-400 font-semibold uppercase">Total paid</p>
          <p className="text-2xl font-black text-emerald-600 mt-0.5">
            FCFA {Number(order.total).toLocaleString()}
          </p>
        </div>
      </div>
      <div className="mt-6 flex justify-end">
        <Link
          to={`/orders/${order.id}`}
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-semibold transition shadow-sm hover:shadow-md"
        >
          <Eye size={18} />
          View details
        </Link>
      </div>
    </div>
  );
}
