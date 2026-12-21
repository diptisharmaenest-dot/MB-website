/**
 * Mobile OTP for the kitchen application form.
 *
 * TEST MODE ONLY: no SMS is sent and the code is always 123456. This lets the form flow be built
 * and reviewed before the backend has OTP endpoints. It is NOT real verification: anyone who knows
 * the code passes, and the application endpoint does not check it.
 *
 * Going live: replace the two functions below with calls to the backend, e.g.
 *   POST /api/public/otp/send    { mobile }        → sends the SMS (DLT-approved template)
 *   POST /api/public/otp/verify  { mobile, code }  → returns a short-lived verification token
 * then send that token with the application and have the backend reject unverified numbers.
 * Finally set OTP_TEST_MODE to false so the test-code hint disappears from the form.
 */
export const OTP_TEST_MODE = true
export const OTP_TEST_CODE = '123456'
export const OTP_LENGTH = 6
export const OTP_RESEND_SECONDS = 30

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** "Sends" a code to the 10-digit mobile number. */
export async function sendMobileOtp(mobile: string): Promise<void> {
  void mobile
  await wait(600)
}

/** Resolves to true when the code is correct for this mobile number. */
export async function verifyMobileOtp(mobile: string, code: string): Promise<boolean> {
  void mobile
  await wait(500)
  return code === OTP_TEST_CODE
}
