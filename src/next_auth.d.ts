import dafaultseession from "next-auth";
declare module "next-auth" {
  interface Session {
    user: {
      id: string
      
    } & defaultSession['user'];
  }
}
export {};