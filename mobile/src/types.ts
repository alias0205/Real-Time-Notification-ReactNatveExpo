export type UserRole = 'admin' | 'user';
export type LeaveRequestStatus = 'pending' | 'approved' | 'rejected';
export type RealtimeStatus = 'disconnected' | 'connecting' | 'connected' | 'failed';
export type AuthMode = 'login' | 'register';

export type User = {
  id: number;
  name: string;
  email: string;
  role: UserRole;
};

export type LeaveRequest = {
  id: number;
  start_date: string;
  end_date: string;
  reason: string;
  status: LeaveRequestStatus;
  decision_note: string | null;
  reviewed_at: string | null;
  user?: User;
  reviewer?: User | null;
};

export type AppNotification = {
  id: string;
  type: string;
  title: string;
  message: string;
  data: {
    leave_request?: LeaveRequest;
  };
  read_at: string | null;
  created_at: string;
};

export type AuthPayload = {
  email: string;
  password: string;
};

export type AuthFormValues = {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
};

export type LeaveFormValues = {
  start_date: string;
  end_date: string;
  reason: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
};

export type AuthResponse = {
  token: string;
  user: User;
};