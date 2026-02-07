import NextAuth from "next-auth";
import authOptions from "@/lif/auth";
NextAuth(authOptions);

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };