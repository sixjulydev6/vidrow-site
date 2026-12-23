import { APIError, type CollectionConfig } from "payload";
import { admins, adminsOnlyField, adminsOrSelf, isAdmin } from "../access.ts";

// the people who can log in to /admin. Anyone can sign up (at /admin/signup),
// but a new account can't log in until an admin ticks "Approved". The very
// first account is made an approved admin, so someone can approve the rest.
export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    group: "Admin",
    useAsTitle: "email",
    defaultColumns: ["email", "name", "role", "approved", "createdAt"],
    description: "People who can log in to the CMS. New sign-ups wait here until an admin ticks Approved.",
  },
  access: {
    // signing up is open; the hook below decides what a new account may be
    create: () => true,
    read: adminsOrSelf,
    update: adminsOrSelf,
    delete: admins,
    // only approved accounts get into the admin panel
    admin: ({ req: { user } }) => Boolean((user as { approved?: boolean } | null)?.approved),
  },
  fields: [
    { name: "name", type: "text" },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      options: [
        { label: "Editor (edits work and campaigns)", value: "editor" },
        { label: "Admin (also approves and manages accounts)", value: "admin" },
      ],
      access: { create: adminsOnlyField, update: adminsOnlyField },
    },
    {
      name: "approved",
      type: "checkbox",
      defaultValue: false,
      admin: { description: "Tick to let this person log in and edit." },
      access: { create: adminsOnlyField, update: adminsOnlyField },
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation !== "create") return data;
        // the first account ever made runs the CMS
        const { totalDocs } = await req.payload.count({ collection: "users", overrideAccess: true });
        if (totalDocs === 0) return { ...data, role: "admin", approved: true };
        // anyone else signing themselves up starts as an unapproved editor
        if (!isAdmin(req.user as never)) return { ...data, role: "editor", approved: false };
        return data;
      },
    ],
    beforeLogin: [
      ({ user }) => {
        if (!user?.approved) {
          throw new APIError("Your account is waiting for an admin to approve it.", 403, null, true);
        }
        return user;
      },
    ],
  },
};
