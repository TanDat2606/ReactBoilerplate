import { isRouteErrorResponse, useRouteError } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <div className="justify-items-center">
        <h1 className="font-bold">Oops…</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Status: {error.status}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {error.statusText}
        </p>
      </div>
    );
  }

  return (
    <div className="justify-items-center">
      <h1 className="text-xl font-semibold">Something went wrong</h1>
      <pre className="text-xs text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 p-2 rounded overflow-auto">
        {String((error as Error)?.message ?? error)}
      </pre>
    </div>
  );
}
