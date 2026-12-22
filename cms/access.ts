import type { Access, FieldAccess } from "payload";

// who may do what in the CMS: anyone can sign up, but an account can only
// edit once an admin has approved it, and only admins manage other accounts

type CmsUser = { id: number | string; role?: "admin" | "editor"; approved?: boolean } | null | undefined;

export const isApproved = (user: CmsUser) => Boolean(user?.approved);
export const isAdmin = (user: CmsUser) => Boolean(user?.approved && user?.role === "admin");

// the site's content is public anyway: anyone may read it
export const anyone: Access = () => true;

// editing content needs an approved account
export const approved: Access = ({ req: { user } }) => isApproved(user as CmsUser);

// managing accounts needs an approved admin
export const admins: Access = ({ req: { user } }) => isAdmin(user as CmsUser);

// an admin sees every account; anyone else only their own
export const adminsOrSelf: Access = ({ req: { user } }) => {
  if (isAdmin(user as CmsUser)) return true;
  if (user) return { id: { equals: user.id } };
  return false;
};

// a field only an admin may set (role, approval)
export const adminsOnlyField: FieldAccess = ({ req: { user } }) => isAdmin(user as CmsUser);
