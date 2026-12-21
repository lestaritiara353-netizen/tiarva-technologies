import { useState } from "react";
import { Input, Select, Table, Tag } from "antd";
import type { TableProps } from "antd";

import CustomButton from "../components/CustomButton";
import Sidebar from "../components/Sidebar";
import type { User } from "../types/user";

type UserListProps = {
  users: User[];
  onAddUser: () => void;
};

function UserList({ users, onAddUser }: UserListProps) {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("Semua Peran");

  const filteredUsers = users.filter((user) => {
    const matchSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchRole =
      roleFilter === "Semua Peran" || user.role === roleFilter;

    return matchSearch && matchRole;
  });

  const columns: TableProps<User>["columns"] = [
    {
      title: "NAMA",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "EMAIL",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "PERAN",
      dataIndex: "role",
      key: "role",
      render: (role: User["role"]) => (
        <Tag color="geekblue">{role}</Tag>
      ),
    },
    {
      title: "STATUS",
      dataIndex: "status",
      key: "status",
      render: (status: User["status"]) => (
        <Tag color={status === "Aktif" ? "success" : "default"}>
          ● {status}
        </Tag>
      ),
    },
    {
      title: "AKSI",
      key: "action",
      render: () => (
        <div className="flex gap-3">
          <button type="button" className="text-blue-600">
            Edit
          </button>
          <button type="button" className="text-red-600">
            Hapus
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Sidebar />

      <main className="md:ml-60">
        <header className="flex items-center justify-between bg-[#0F172A] px-5 py-4 text-white md:hidden">
          <h2 className="font-bold">CodeLabs</h2>
          <span>☰</span>
        </header>

        <section className="p-5 md:p-8">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-[28px] font-semibold">
                Daftar Pengguna
              </h1>
              <p className="mt-1 text-sm text-[#64748B]">
                Kelola akun pengguna dan akses mereka.
              </p>
            </div>

            <CustomButton onClick={onAddUser}>
              + Tambah Pengguna
            </CustomButton>
          </div>

          <div className="mb-5 flex flex-col gap-3 sm:flex-row">
            <Input
              placeholder="Cari nama atau email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="sm:max-w-sm"
              allowClear
            />

            <Select
              value={roleFilter}
              onChange={setRoleFilter}
              className="w-full sm:w-40"
              options={[
                { value: "Semua Peran", label: "Semua Peran" },
                { value: "Admin", label: "Admin" },
                { value: "Editor", label: "Editor" },
                { value: "Viewer", label: "Viewer" },
              ]}
            />
          </div>

          <div className="hidden overflow-hidden rounded-xl border border-[#E2E8F0] bg-white md:block">
            <Table<User>
              rowKey="id"
              columns={columns}
              dataSource={filteredUsers}
              pagination={{
                pageSize: 6,
                showSizeChanger: false,
                showTotal: (total) =>
                  `Menampilkan 1-${total} dari ${total} pengguna`,
              }}
            />
          </div>

          <div className="space-y-3 md:hidden">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className="rounded-xl border border-[#E2E8F0] bg-white p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                      {user.name
                        .split(" ")
                        .map((word) => word[0])
                        .join("")}
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold">
                        {user.name}
                      </p>
                      <p className="break-all text-xs text-[#64748B]">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <Tag color={user.status === "Aktif" ? "success" : "default"}>
                    {user.status}
                  </Tag>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-[#E2E8F0] pt-3">
                  <Tag color="geekblue">{user.role}</Tag>

                  <div className="flex gap-3 text-sm">
                    <button type="button" className="text-blue-600">
                      Edit
                    </button>
                    <button type="button" className="text-red-600">
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {filteredUsers.length === 0 && (
              <p className="py-8 text-center text-sm text-[#64748B]">
                Pengguna tidak ditemukan.
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default UserList;