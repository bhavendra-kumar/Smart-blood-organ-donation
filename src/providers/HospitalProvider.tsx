'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { 
  mockRequests as initialRequests, 
  mockDonors as initialDonors, 
  mockAppointments as initialAppointments,
  mockInventory as initialInventory,
  mockNotifications as initialNotifications,
  currentHospital,
  BloodRequest,
  DonorMatch,
  Appointment,
  BloodInventoryItem,
  HospitalNotification
} from '@/lib/mock-data';

interface HospitalContextType {
  hospital: typeof currentHospital;
  requests: BloodRequest[];
  donors: DonorMatch[];
  appointments: Appointment[];
  inventory: BloodInventoryItem[];
  notifications: HospitalNotification[];
  
  // Actions
  addRequest: (request: BloodRequest) => void;
  updateRequestStatus: (id: string, status: BloodRequest['status']) => void;
  addNotification: (notification: HospitalNotification) => void;
  markAllNotificationsRead: () => void;
  addAppointment: (appointment: Appointment) => void;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => void;
}

const HospitalContext = createContext<HospitalContextType | undefined>(undefined);

export function HospitalProvider({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState<BloodRequest[]>(initialRequests);
  const [donors] = useState<DonorMatch[]>(initialDonors);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [inventory] = useState<BloodInventoryItem[]>(initialInventory);
  const [notifications, setNotifications] = useState<HospitalNotification[]>(initialNotifications);

  const addRequest = (request: BloodRequest) => {
    setRequests(prev => [request, ...prev]);
  };

  const updateRequestStatus = (id: string, status: BloodRequest['status']) => {
    setRequests(prev => 
      prev.map(req => req.id === id ? { ...req, status } : req)
    );
  };

  const addNotification = (notification: HospitalNotification) => {
    setNotifications(prev => [notification, ...prev]);
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, isRead: true }))
    );
  };

  const addAppointment = (appointment: Appointment) => {
    setAppointments(prev => [appointment, ...prev]);
  };

  const updateAppointmentStatus = (id: string, status: Appointment['status']) => {
    setAppointments(prev => 
      prev.map(apt => apt.id === id ? { ...apt, status } : apt)
    );
  };

  return (
    <HospitalContext.Provider value={{
      hospital: currentHospital,
      requests,
      donors,
      appointments,
      inventory,
      notifications,
      addRequest,
      updateRequestStatus,
      addNotification,
      markAllNotificationsRead,
      addAppointment,
      updateAppointmentStatus
    }}>
      {children}
    </HospitalContext.Provider>
  );
}

export function useHospital() {
  const context = useContext(HospitalContext);
  if (context === undefined) {
    throw new Error('useHospital must be used within a HospitalProvider');
  }
  return context;
}
