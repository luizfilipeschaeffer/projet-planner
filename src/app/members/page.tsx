import { Header } from "@/components/Layout/Sidebar";

export default function MembersPage() {
  return (
    <>
      <Header />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 bg-zinc-50/30">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-lg font-medium text-zinc-900 tracking-tight">Team Members</h1>
          <p className="text-xs text-zinc-500 mt-1">Manage your team and permissions.</p>
          
          {/* Placeholder content */}
          <div className="mt-6 bg-white border border-zinc-200 rounded-xl p-8 text-center">
            <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-3 text-zinc-400">
              <iconify-icon icon="solar:users-group-rounded-linear" width="24" />
            </div>
            <p className="text-sm text-zinc-600">Team Members page - Em desenvolvimento</p>
          </div>
        </div>
      </div>
    </>
  );
}
