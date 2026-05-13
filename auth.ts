import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {
        if (
          credentials.email === "admin@test.com" &&
          credentials.password === "1234"
        ) {
          return {
            id: "1",
            name: "Admin",
            email: "admin@test.com",
          };
        }

        return null;
      },
    }),
  ],

  secret: process.env.AUTH_SECRET,

  session: {
    strategy: "jwt",
  },
});