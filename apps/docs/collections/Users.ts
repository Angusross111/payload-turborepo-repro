import { verify } from "@repo/auth/auth";
import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
    slug: "users",
    admin: {
        useAsTitle: "email",
    },
    auth: true,
    fields: [
        // Email added by default
        // Add more fields as needed
    ],
    access: {
        read: () => {
            const test = verify();
            return test;
        },
    },
};
