
import {
  AppstoreOutlined,
  TeamOutlined,
  SafetyOutlined,
  SettingOutlined,
} from "@ant-design/icons";

const menuItems = [
  {
    label: "Dashboard",
    icon: AppstoreOutlined,
    active: false,
  },
  {
    label: "Pengguna",
    icon: TeamOutlined,
    active: true,
  },
  {
    label: "Peran & Akses",
    icon: SafetyOutlined,
    active: false,
  },
  {
    label: "Pengaturan",
    icon: SettingOutlined,
    active: false,
  },
];

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-60 bg-[#0F172A] px-5 py-6 text-white md:block">
      <h2 className="mb-10 text-2xl font-bold">CodeLabs</h2>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm ${
                item.active
                  ? "bg-slate-700 font-medium text-white"
                  : "text-slate-400"
              }`}
            >
              <Icon className="text-xl" />
              <span>{item.label}</span>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
