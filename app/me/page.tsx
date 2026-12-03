import { unauthorized } from "next/navigation";
import { generateToken } from "../actions/me";
import PageHeader from "../components/PageHeader";
import SubmitButton from "../components/SubmitButton";
import { Suspense } from "react";
import { getCurrentUser } from "../services/session";

const MeContent = async () => {
  const user = await getCurrentUser();

  if (!user) {
    unauthorized();
  }

  return (
    <div>
      <PageHeader title="My Profile" />
      <div className="mb-4 font-semibold">
        Name: <span className="text-gray-500">{user.name}</span>
      </div>
      <div className="mb-4 font-semibold">
        Username: <span className="text-gray-500">{user.username}</span>
      </div>
      <hr />
      <h3 className="text-2xl font-bold my-4">API Token</h3>
      <p className="text-gray-500 mb-4">Current token:</p>
      <div className="bg-gray-200 mb-4 p-2">
        {user.token ?? "No token has been generated"}
      </div>
      <form action={generateToken}>
        <input type="hidden" name="username" value={user.username} />
        <SubmitButton label="Generate New Token" />
      </form>
    </div>
  );
};

const MePage = async () => {
  return (
    <Suspense fallback={<p>Loading me...</p>}>
      <MeContent />
    </Suspense>
  );
};

export default MePage;
