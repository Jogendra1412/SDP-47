import MainLayout from "../layout/MainLayout";

function Profile() {
  return (
    <MainLayout role="Admin">
      <h1 className="text-3xl font-bold mb-8">Profile</h1>

      <div className="bg-white p-8 rounded-2xl shadow-md max-w-xl">
        <div className="flex items-center gap-6 mb-6">
          <div className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold">
            SS
          </div>

          <div>
            <h2 className="text-xl font-semibold">Sai Santosh</h2>
            <p className="text-slate-500">Admin</p>
          </div>
        </div>

        <div className="space-y-3 text-slate-600">
          <p><strong>Email:</strong> sai@example.com</p>
          <p><strong>Joined:</strong> Feb 2026</p>
        </div>
      </div>
    </MainLayout>
  );
}

export default Profile;