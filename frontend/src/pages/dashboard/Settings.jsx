
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Shield, LogOut } from 'lucide-react';

import Navbar from '../../components/layout/Navbar';
import Sidebar from '../../components/layout/Sidebar';
import useAuthStore from '../../store/authStore';
import { getProfile } from '../../services/authService';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

function Settings() {
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const logout = useAuthStore((state) => state.logout);

  const [isLoading, setIsLoading] = useState(!user);
  const [profileError, setProfileError] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setIsLoading(true);
        setProfileError('');

        const response = await getProfile();
        setUser(response.user);
      } catch (error) {
        setProfileError(
          error.response?.data?.message || 'Failed to load profile.'
        );
      } finally {
        setIsLoading(false);
      }
    };

    if (!user) {
      loadProfile();
    }
  }, [user, setUser]);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-8">
          <h2 className="mb-2 text-3xl font-bold">Settings</h2>

          <p className="mb-8 text-muted-foreground">
            Manage your account information and preferences.
          </p>

          <div className="max-w-3xl space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Profile Information
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-5">
                {isLoading ? (
                  <p className="text-muted-foreground">
                    Loading profile...
                  </p>
                ) : profileError ? (
                  <p className="text-sm text-red-600">
                    {profileError}
                  </p>
                ) : (
                  <>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Full Name
                      </p>
                      <p className="font-medium">
                        {user?.name || 'Not available'}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground">
                        Email Address
                      </p>
                      <p className="font-medium">
                        {user?.email || 'Not available'}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground">
                        Account Role
                      </p>
                      <p className="font-medium capitalize">
                        {user?.role || 'User'}
                      </p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Account Security
                </CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Your account is protected by authentication.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Account Actions</CardTitle>
              </CardHeader>

              <CardContent>
                <Button variant="destructive" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Settings;
