import { useState } from 'react';
import Welcome from './Welcome';
import { AuthContext } from './AuthContext';

export function AuthProvider({ children }) {
  const [authenticated, setAuthenticated] = useState(false);

  return (
    <AuthContext.Provider value={{ authenticated, setAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

// Optional: keep a component that renders Welcome wrapped with provider
export default function Authenticate() {
  return (
    <AuthProvider>
      <Welcome />
    </AuthProvider>
  );
}
