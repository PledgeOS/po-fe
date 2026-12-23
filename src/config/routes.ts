export const ROUTES = {
  public: {
    home: '/',
    signIn: '/sign-in',
    register: '/register',
    verify: '/verify',
    resetPassword: '/reset-password',
    sessionExpired: '/session-expired',
  },
  customer: {
    dashboard: '/customer/dashboard',
    loans: '/customer/loans',
    payments: '/customer/payments',
  },
  operator: {
    dashboard: '/operator/dashboard',
    queue: '/operator/queue',
    offers: '/operator/offers',
  },
  reviewer: {
    dashboard: '/reviewer/dashboard',
    cases: '/reviewer/cases',
  },
  admin: {
    dashboard: '/admin/dashboard',
    users: '/admin/users',
    settings: '/admin/settings',
  },
} as const;

export type UserRole = 'customer' | 'operator' | 'reviewer' | 'admin';

export const ROUTE_ACCESS: Record<string, UserRole | 'public'> = {
  '/': 'public',
  '/sign-in': 'public',
  '/register': 'public',
  '/verify': 'public',
  '/reset-password': 'public',
  '/session-expired': 'public',
  '/customer': 'customer',
  '/operator': 'operator',
  '/reviewer': 'reviewer',
  '/admin': 'admin',
};

export function getRouteRole(pathname: string): UserRole | 'public' {
  if (pathname.startsWith('/admin')) return 'admin';
  if (pathname.startsWith('/reviewer')) return 'reviewer';
  if (pathname.startsWith('/operator')) return 'operator';
  if (pathname.startsWith('/customer')) return 'customer';
  return 'public';
}
