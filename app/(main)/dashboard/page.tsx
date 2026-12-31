import { checkUser } from "@/actions/check-user";
import { redirect } from "next/navigation";

export default async function page() {
  const user = await checkUser();
  if (!user) redirect("/sign-in");

  return (
    <div>
      <h2>Welcome, {user.name}</h2>
      <p>Your email is: {user.email}</p>
      <p>Your id is: {user.clerkId}</p>
    </div>
  );
}
