import { DefaultSession, DefaultUser } from "next-auth";
import { JWT as DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: string;
    } & DefaultSession["user"];
  }

  // FIX: the credentials `authorize()` return value, and the `user`
  // param in the jwt() callback, are typed as this `User` — adding
  // `role` here removes the need for `as any` / `as unknown as {...}`
  // casts in lib/auth.ts.
  interface User extends DefaultUser {
    role: string;
  }
}

declare module "next-auth/jwt" {
  // FIX: same idea for the token itself, used in jwt()/session().
  interface JWT extends DefaultJWT {
    id: string;
    role: string;
  }
}
