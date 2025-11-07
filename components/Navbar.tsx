"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { useRouter } from "next/navigation";
import { UserRound } from "lucide-react";

interface User {
  _id: string;
  name: string;
  email: string;
}

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const token =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("userData") || "{}")?.token
      : null;

  const fetchUser = async () => {
    try {
      const { data } = await axios.get("/api/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(data);
      setForm({ name: data.name, email: data.email, password: "" });
    } catch {
      toast.error("Failed to fetch profile");
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const handleUpdate = async () => {
    setLoading(true);
    try {
      await axios.put("/api/profile", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Profile updated");
      setOpen(false);
      fetchUser();
    } catch {
      toast.error("Update failed");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("userData");
    router.push("/login");
  };

  return (
    <>
      <div className="flex justify-between items-center bg-white shadow-sm px-6 py-4 border-b">
        <h1 className="font-semibold text-gray-900 text-xl">Task Dashboard</h1>
        <div className="flex items-center gap-4">
          <Button
            onClick={() => setOpen(true)}
            variant="outline"
            className="hover:bg-gray-100 p-2 rounded-full"
          >
            <UserRound className="w-5 h-5 text-gray-700" />
          </Button>
          <Button
            onClick={logout}
            className="bg-gradient-to-r from-purple-600 hover:from-purple-700 to-blue-600 hover:to-blue-700 text-white"
          >
            Logout
          </Button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-gray-900">Profile Details</DialogTitle>
          </DialogHeader>

          {!user ? (
            <div className="flex justify-center py-8">
              <Spinner />
            </div>
          ) : (
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="border-gray-300 h-10"
                />
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="border-gray-300 h-10"
                />
              </div>

              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="border-gray-300 h-10"
                />
                <p className="mt-1 text-gray-500 text-xs">
                  Leave blank if you dont want to change password
                </p>
              </div>

              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={handleUpdate}
                  disabled={loading}
                  className="bg-gradient-to-r from-purple-600 hover:from-purple-700 to-blue-600 hover:to-blue-700 text-white"
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <Spinner /> Updating...
                    </div>
                  ) : (
                    "Save Changes"
                  )}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
