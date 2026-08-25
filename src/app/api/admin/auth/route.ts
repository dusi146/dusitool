import { NextResponse } from 'next/server';

// Server-side passcode (checks ADMIN_PASSCODE first, then NEXT_PUBLIC_ADMIN_PASSCODE, then default)
const SERVER_ADMIN_PASSCODE =
  process.env.ADMIN_PASSCODE ||
  process.env.NEXT_PUBLIC_ADMIN_PASSCODE ||
  'dusiTool2026';

// Simple in-memory rate limiter for brute-force protection
const attemptTracker = new Map<string, { attempts: number; lockedUntil: number }>();

export async function POST(request: Request) {
  try {
    const { passcode } = await request.json();

    // Client IP or identifier
    const clientIp = request.headers.get('x-forwarded-for') || 'unknown-client';
    const now = Date.now();
    const tracker = attemptTracker.get(clientIp) || { attempts: 0, lockedUntil: 0 };

    // Check if currently rate-limited
    if (tracker.lockedUntil > now) {
      const waitSeconds = Math.ceil((tracker.lockedUntil - now) / 1000);
      return NextResponse.json(
        {
          success: false,
          message: `Quá nhiều lần thử sai. Vui lòng thử lại sau ${waitSeconds} giây.`,
        },
        { status: 429 }
      );
    }

    if (!passcode || typeof passcode !== 'string') {
      return NextResponse.json(
        { success: false, message: 'Vui lòng nhập mã bảo mật.' },
        { status: 400 }
      );
    }

    // Check password
    if (passcode.trim() === SERVER_ADMIN_PASSCODE) {
      // Reset tracker on success
      attemptTracker.delete(clientIp);

      return NextResponse.json({
        success: true,
        message: 'Xác thực thành công.',
        token: `auth_${Date.now()}_${Math.random().toString(36).substring(2, 10)}`,
      });
    } else {
      // Increment failed attempts
      tracker.attempts += 1;
      if (tracker.attempts >= 5) {
        // Lock for 60 seconds after 5 failed attempts
        tracker.lockedUntil = now + 60 * 1000;
      }
      attemptTracker.set(clientIp, tracker);

      return NextResponse.json(
        {
          success: false,
          message: 'Mã bảo mật không chính xác.',
          remainingAttempts: Math.max(0, 5 - tracker.attempts),
        },
        { status: 401 }
      );
    }
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: 'Lỗi xử lý xác thực.' },
      { status: 500 }
    );
  }
}
