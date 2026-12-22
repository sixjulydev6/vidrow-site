import type { Payload } from "payload";

// on the dashboard, for admins: the sign-ups still waiting to be approved,
// each linked to its account so it can be approved in one click
export async function PendingApprovals({ payload, user }: { payload: Payload; user?: { role?: string } | null }) {
  if (user?.role !== "admin") return null;
  const { docs } = await payload.find({
    collection: "users",
    where: { approved: { not_equals: true } },
    limit: 20,
    sort: "-createdAt",
    overrideAccess: true,
  });
  if (!docs.length) return null;
  return (
    <div style={{ marginBottom: "2rem", padding: "1rem 1.25rem", border: "1px solid var(--theme-warning-400, #e9b949)", borderRadius: 6 }}>
      <strong>{`${docs.length} account${docs.length === 1 ? "" : "s"} waiting for approval`}</strong>
      <ul style={{ margin: "0.5rem 0 0", paddingLeft: "1.25rem" }}>
        {docs.map((u) => (
          <li key={u.id}>
            <a href={`/admin/collections/users/${u.id}`}>{u.name ? `${u.name} (${u.email})` : u.email}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
