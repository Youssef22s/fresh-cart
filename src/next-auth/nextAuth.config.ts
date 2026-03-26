import { jwtDecode } from "jwt-decode";
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const nextAuthConfig: NextAuthOptions = {
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async function (credentials) {
        const res = await fetch(
          "https://ecommerce.routemisr.com/api/v1/auth/signin",
          {
            method: "POST",
            body: JSON.stringify(credentials),
            headers: { "Content-Type": "application/json" },
          }
        );
        const finalRes = await res.json();
        // console.log("Final res from auth", finalRes);

        if (res.ok) {
          const { name, email } = finalRes.user;
          const data: { id: string } = jwtDecode(finalRes.token);
          return {
            name,
            email,
            id: data.id,
            tokenCredentials: finalRes.token,
          };
        }

        return null;
      },
    }),
  ],
  callbacks: {
    jwt: function (param) {
      if (param.user) {
        param.token.userToken = (param.user as any).tokenCredentials;
        param.token.id = (param.user as any).id;
      }
      // console.log("JWT PARAM LOG", param);
      return param.token;
    },
    session: function (param) {
      // console.log("SESSION PARAM", param);

      (param.session.user as any).id = param.token.id;
      return param.session;
    },
  },
  jwt: {
    maxAge: 60 * 60 * 24,
  },
  pages: {
    signIn: "/signin",
  },
};
