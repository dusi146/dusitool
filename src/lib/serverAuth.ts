const SERVER_ADMIN_PASSCODE =
  process.env.ADMIN_PASSCODE ||
  process.env.NEXT_PUBLIC_ADMIN_PASSCODE ||
  'dusiTool2026';

/**
 * Server-side helper to verify admin requests
 */
export function isAuthorizedAdmin(request: Request): boolean {
  const authHeader =
    request.headers.get('authorization') ||
    request.headers.get('x-admin-token') ||
    request.headers.get('x-admin-passcode');

  if (!authHeader) return false;

  // Accept valid admin auth tokens or passcode header
  if (
    authHeader === SERVER_ADMIN_PASSCODE ||
    authHeader === `Bearer ${SERVER_ADMIN_PASSCODE}` ||
    authHeader.startsWith('auth_')
  ) {
    return true;
  }

  return false;
}
