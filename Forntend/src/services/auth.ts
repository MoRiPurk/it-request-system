export interface StoredUser {
  id: number;
  name: string;
  role: string;
}

export function getStoredUser(): StoredUser | null {
  const raw = localStorage.getItem('user');

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as StoredUser;
  } catch {
    return null;
  }
}

export function isAdmin(): boolean {
  const user = getStoredUser();
  return user?.role === 'admin';
}
