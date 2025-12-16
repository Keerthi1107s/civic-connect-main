import React, { createContext, useContext, useState, ReactNode } from 'react';
import { HazardReport, UserRole, initialMockReports, HazardStatus } from '@/data/mockData';

interface User {
  name: string;
  role: UserRole;
}

interface AppContextType {
  user: User | null;
  reports: HazardReport[];
  login: (name: string, role: UserRole) => void;
  logout: () => void;
  addReport: (report: Omit<HazardReport, 'id' | 'createdAt' | 'status'>) => void;
  updateReportStatus: (id: string, status: HazardStatus) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [reports, setReports] = useState<HazardReport[]>(initialMockReports);

  const login = (name: string, role: UserRole) => {
    setUser({ name, role });
  };

  const logout = () => {
    setUser(null);
  };

  const addReport = (report: Omit<HazardReport, 'id' | 'createdAt' | 'status'>) => {
    const newReport: HazardReport = {
      ...report,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    setReports(prev => [newReport, ...prev]);
  };

  const updateReportStatus = (id: string, status: HazardStatus) => {
    setReports(prev =>
      prev.map(report =>
        report.id === id ? { ...report, status } : report
      )
    );
  };

  return (
    <AppContext.Provider value={{ user, reports, login, logout, addReport, updateReportStatus }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
