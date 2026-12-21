import { Form, Input, Select, Switch, message } from "antd";

import Sidebar from "../components/Sidebar";
import CustomButton from "../components/CustomButton";
import type { AddUserValues } from "../types/user";

type AddUserProps = {
  onCancel: () => void;
  onSave: (values: AddUserValues) => void;
};

function AddUser({ onCancel, onSave }: AddUserProps) {
  const onFinish = (values: AddUserValues) => {
    onSave(values);
    message.success("Pengguna berhasil ditambahkan!");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Sidebar />

      <main className="md:ml-60">
        <header className="bg-[#0F172A] px-5 py-4 text-white md:hidden">
          <h2 className="font-bold">CodeLabs</h2>
        </header>

        <section className="p-5 md:p-8">
          <div className="mb-6">
            <h1 className="text-[28px] font-semibold">
              Tambah Pengguna
            </h1>
            <p className="mt-1 text-sm text-[#64748B]">
              Tambahkan akun pengguna baru.
            </p>
          </div>

          <div className="max-w-2xl rounded-xl border border-[#E2E8F0] bg-white p-5 md:p-8">
            <Form
              layout="vertical"
              onFinish={onFinish}
              initialValues={{ active: true }}
            >
              <Form.Item
                label="Nama Lengkap"
                name="name"
                rules={[
                  {
                    required: true,
                    message: "Nama wajib diisi",
                  },
                ]}
              >
                <Input placeholder="Masukkan nama lengkap" />
              </Form.Item>

              <Form.Item
                label="Email"
                name="email"
                rules={[
                  {
                    required: true,
                    message: "Email wajib diisi",
                  },
                  {
                    type: "email",
                    message: "Format email tidak valid",
                  },
                ]}
              >
                <Input placeholder="contoh@email.com" />
              </Form.Item>

              <Form.Item
                label="Peran"
                name="role"
                rules={[
                  {
                    required: true,
                    message: "Silakan pilih peran",
                  },
                ]}
              >
                <Select
                  placeholder="Pilih peran pengguna"
                  options={[
                    { value: "Admin", label: "Admin" },
                    { value: "Editor", label: "Editor" },
                    { value: "Viewer", label: "Viewer" },
                  ]}
                />
              </Form.Item>

              <Form.Item
                label="Password"
                name="password"
                rules={[
                  {
                    required: true,
                    message: "Password wajib diisi",
                  },
                  {
                    min: 8,
                    message: "Password minimal 8 karakter",
                  },
                ]}
              >
                <Input.Password placeholder="Masukkan password uji" />
              </Form.Item>

              <Form.Item
                label="Status Pengguna"
                name="active"
                valuePropName="checked"
              >
                <Switch checkedChildren="Aktif" unCheckedChildren="Nonaktif" />
              </Form.Item>

              <div className="flex justify-end gap-3 border-t border-[#E2E8F0] pt-5">
                <CustomButton
                  variant="secondary"
                  type="button"
                  onClick={onCancel}
                >
                  Batal
                </CustomButton>

                <CustomButton type="submit">
                  Simpan
                </CustomButton>
              </div>
            </Form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AddUser;