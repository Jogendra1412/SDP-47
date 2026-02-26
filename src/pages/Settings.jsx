import MainLayout from "../layout/MainLayout";

function Settings() {
  return (
    <MainLayout role="Admin">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>

      <div className="bg-white p-6 rounded-2xl shadow-md max-w-xl">
        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-2">Organization Name</label>
            <input
              className="w-full border rounded-lg p-2"
              placeholder="Research Organization"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Notification Email</label>
            <input
              className="w-full border rounded-lg p-2"
              placeholder="admin@example.com"
            />
          </div>

          <button className="bg-primary text-white px-4 py-2 rounded-lg">
            Save Changes
          </button>
        </div>
      </div>
    </MainLayout>
  );
}

export default Settings;