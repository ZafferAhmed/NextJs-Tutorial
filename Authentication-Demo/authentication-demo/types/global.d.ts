export {};

import type { JwtSessionClaims } from "@clerk/nextjs/server";

export type Roles = "admin" | "moderate";

declare global {
  interface CustomJwtSessionClaims extends JwtSessionClaims {
    metadata: {
      role?: Roles;
    };
  }
}
