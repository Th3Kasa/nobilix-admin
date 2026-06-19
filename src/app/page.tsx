import { redirect } from "next/navigation";

export default function Home() {
  // Middleware gates this — unauthenticated users are sent to /login.
  redirect("/dashboard");
}
