import React from 'react';
import useStore from '../../store/useStore';
import StudentDashboard from './StudentDashboard';
import AdminDashboard from './AdminDashboard';
import MentorView from './MentorView';

export default function Dashboard() {
  const { role } = useStore();

  if (role === 'admin') {
    return <AdminDashboard />;
  }
  if (role === 'mentor') {
    return <MentorView />;
  }
  return <StudentDashboard />;
}
