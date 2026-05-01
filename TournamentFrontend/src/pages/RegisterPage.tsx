import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRegisterMutation } from "../hooks/useAuthMutations";
import {
  createRegisterSchema,
  type RegisterFormValues,
} from "../schemas/authSchemas";

export default function RegisterPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const registerMutation = useRegisterMutation();

  const schema = useMemo(() => createRegisterSchema(t), [t]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    await registerMutation.mutateAsync(values);
    navigate("/");
  };

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="mb-6 text-2xl font-bold text-slate-900">
          {t("auth.registerTitle")}
        </h1>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <label className="block">
            <span className="mb-1 block text-sm text-slate-700">
              {t("auth.username")}
            </span>
            <input
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
              {...register("username")}
            />
            {errors.username ? (
              <p className="mt-1 text-sm text-red-600">
                {errors.username.message}
              </p>
            ) : null}
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-700">
              {t("auth.email")}
            </span>
            <input
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
              type="email"
              {...register("email")}
            />
            {errors.email ? (
              <p className="mt-1 text-sm text-red-600">
                {errors.email.message}
              </p>
            ) : null}
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-700">
              {t("auth.password")}
            </span>
            <input
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500"
              type="password"
              {...register("password")}
            />
            {errors.password ? (
              <p className="mt-1 text-sm text-red-600">
                {errors.password.message}
              </p>
            ) : null}
          </label>

          {registerMutation.error ? (
            <p className="text-sm text-red-600">
              {registerMutation.error.message}
            </p>
          ) : null}

          <button
            className="w-full rounded-lg bg-slate-900 px-4 py-2 font-medium text-white disabled:opacity-60"
            type="submit"
            disabled={registerMutation.isPending}
          >
            {t("auth.registerCta")}
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-600">
          {t("auth.hasAccount")}{" "}
          <Link className="font-medium text-slate-900 underline" to="/login">
            {t("auth.goLogin")}
          </Link>
        </p>
      </div>
    </main>
  );
}
