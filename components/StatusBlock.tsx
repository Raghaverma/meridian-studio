import type { ApiResult } from "../lib/api";

export function StatusBlock<T>({
  result,
  render,
}: {
  result: ApiResult<T>;
  render: (data: T) => React.ReactNode;
}) {
  if (result.status === "idle") {
    return null;
  }
  if (result.status === "loading") {
    return <p className="muted">Loading…</p>;
  }
  if (result.status === "error") {
    return (
      <div className="error-box">
        <strong>{result.httpStatus ? `HTTP ${result.httpStatus}` : "Error"}</strong>
        <p>{result.error}</p>
        {result.httpStatus === 503 && (
          <p className="muted">
            This endpoint needs a live Meridian instance. Call{" "}
            <code>await meridian.studio({"{ ... }"})</code> from your running app.
          </p>
        )}
      </div>
    );
  }
  return <>{render(result.data)}</>;
}
