import React, { useEffect, useState } from "react";
import {
  UserPlus,
  Search,
  Filter,
  MoreVertical,
  Shield,
  Edit3,
  Trash2,
  RotateCcw,
  X,
  CheckCircle2,
  Key,
  Info,
} from "lucide-react";
import { usersData } from "../../data/user";

const UsersPage = ({ setTitle, setDesc }) => {
  useEffect(() => {
    setTitle("Manajemen Pengguna");
    setDesc("Kelola akses akun Admin Kominfo dan Operator OPD.");
  }, [setTitle, setDesc]);

  // State Data
  const [users, setUsers] = useState(usersData);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("");

  // State Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "OPD Admin",
    department: "",
    status: "Active",
  });

  // --- LOGIC CRUD ---

  const handleOpenAdd = () => {
    setEditingUser(null);
    setFormData({
      name: "",
      email: "",
      role: "OPD Admin",
      department: "",
      status: "Active",
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (user) => {
    setEditingUser(user);
    setFormData(user);
    setIsModalOpen(true);
  };

  const handleSaveUser = (e) => {
    e.preventDefault();
    if (editingUser) {
      // Edit Logic
      const updatedUsers = users.map((u) =>
        u.id === editingUser.id
          ? { ...formData, id: u.id, avatar: u.avatar }
          : u,
      );
      setUsers(updatedUsers);
      alert(`Data pengguna "${formData.name}" berhasil diperbarui.`);
    } else {
      // Create Logic
      const newUser = {
        ...formData,
        id: users.length + 1,
        avatar: formData.name.substring(0, 2).toUpperCase(),
        lastLogin: "Belum pernah",
      };
      setUsers([...users, newUser]);
      // Alert Password Default
      alert(`
        ✅ User Berhasil Dibuat!
        -----------------------
        Email: ${formData.email}
        Password: LaporKra123 (Default)
        
        Mohon informasikan user untuk segera ganti password.
      `);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Hapus user ini?")) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  const handleResetPassword = (name) => {
    if (
      window.confirm(
        `Reset password untuk ${name} menjadi default (LaporKra123)?`,
      )
    ) {
      alert("Password berhasil di-reset ke 'LaporKra123'.");
    }
  };

  // --- FILTERING ---
  const filteredUsers = users.filter((user) => {
    const matchSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRole = roleFilter ? user.role === roleFilter : true;
    return matchSearch && matchRole;
  });

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      {/* HEADER TOOLS */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search
              className="absolute left-3 top-2.5 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Cari nama atau dinas..."
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-600 outline-none cursor-pointer"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="">Semua Role</option>
            <option value="Super Admin">Super Admin</option>
            <option value="OPD Admin">OPD Admin</option>
          </select>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 shadow-sm transition w-full md:w-auto justify-center"
        >
          <UserPlus size={18} />
          <span>Tambah User Baru</span>
        </button>
      </div>

      {/* TABEL USERS */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold border-b border-slate-200">
            <tr>
              <th className="px-6 py-4">Pengguna</th>
              <th className="px-6 py-4">Role & Dinas</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Login Terakhir</th>
              <th className="px-6 py-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredUsers.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50 transition group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-sm border border-slate-200">
                      {user.avatar}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm">
                        {user.name}
                      </p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col items-start gap-1">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                        user.role === "Super Admin"
                          ? "bg-purple-100 text-purple-700 border-purple-200"
                          : "bg-blue-100 text-blue-700 border-blue-200"
                      }`}
                    >
                      {user.role}
                    </span>
                    <span className="text-sm text-slate-600 font-medium">
                      {user.department}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  {user.status === "Active" ? (
                    <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full w-fit">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>{" "}
                      Aktif
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-full w-fit">
                      <div className="w-2 h-2 rounded-full bg-slate-400"></div>{" "}
                      Inactive
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  {user.lastLogin}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleResetPassword(user.name)}
                      title="Reset Password Default"
                      className="p-2 text-slate-400 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition"
                    >
                      <Key size={16} />
                    </button>
                    <button
                      onClick={() => handleOpenEdit(user)}
                      title="Edit User"
                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      title="Hapus User"
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredUsers.length === 0 && (
          <div className="p-12 text-center text-slate-400">
            <p>Tidak ada pengguna ditemukan.</p>
          </div>
        )}
      </div>

      {/* --- MODAL FORM --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          ></div>

          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl z-10 overflow-hidden animate-fade-in-up">
            <div className="bg-slate-50 p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-800">
                {editingUser ? "Edit Data Pengguna" : "Tambah Pengguna Baru"}
              </h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X size={20} className="text-slate-400 hover:text-slate-600" />
              </button>
            </div>

            <form onSubmit={handleSaveUser} className="p-6 space-y-4">
              {/* --- INFO PASSWORD DEFAULT (Hanya Muncul saat Tambah Baru) --- */}
              {!editingUser && (
                <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg flex gap-3 items-start">
                  <Info className="text-blue-600 shrink-0 mt-0.5" size={18} />
                  <div className="text-xs text-blue-800">
                    <p className="font-bold mb-1">Informasi Password</p>
                    <p>Akun baru akan dibuat dengan password default:</p>
                    <div className="mt-1 font-mono font-bold bg-white border border-blue-200 px-2 py-1 rounded inline-block text-slate-700 tracking-wide">
                      LaporKra123
                    </div>
                    <p className="mt-1 opacity-80">
                      *User wajib mengganti password saat login pertama.
                    </p>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                  placeholder="Contoh: Budi Santoso"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  Email Dinas
                </label>
                <input
                  type="email"
                  required
                  className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                  placeholder="nama@karanganyar.go.id"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">
                    Role
                  </label>
                  <select
                    className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                  >
                    <option value="OPD Admin">OPD Admin</option>
                    <option value="Super Admin">Super Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">
                    Status
                  </label>
                  <select
                    className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                  >
                    <option value="Active">Aktif</option>
                    <option value="Inactive">Non-Aktif</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  Dinas / Instansi
                </label>
                <input
                  type="text"
                  required
                  className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                  placeholder="Contoh: Dinas PUPR"
                  value={formData.department}
                  onChange={(e) =>
                    setFormData({ ...formData, department: e.target.value })
                  }
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-bold text-slate-500 hover:bg-slate-100 rounded-lg transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-md transition flex items-center gap-2"
                >
                  <CheckCircle2 size={16} />{" "}
                  {editingUser ? "Simpan Perubahan" : "Buat Akun"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersPage;
