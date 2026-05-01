import { useTranslation } from "react-i18next";
import { useAuthStore } from "../store/useAuthStore";

export default function DashboardPage() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">
          {t("dashboard.title")}
        </h1>
        <p className="mt-2 text-slate-700">{t("dashboard.subtitle")}</p>

        <div className="mt-6 space-y-1 rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
          <p>
            <strong>ID:</strong> {user?.id}
          </p>
          <p>
            <strong>Username:</strong> {user?.username}
          </p>
          <p>
            <strong>{t("dashboard.role")}:</strong> {user?.role}
          </p>
        </div>

        <button
          type="button"
          className="mt-6 rounded-lg bg-slate-900 px-4 py-2 font-medium text-white"
          onClick={clearAuth}
        >
          {t("dashboard.logout")}
        </button>
      </div>
    </main>
  );
}
