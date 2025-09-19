export function verificationEmail(username, token) {
    const verifyUrl = `${process.env.CLIENT_URL}/verify/${token}`;

    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Email Verification</title>
    </head>
    <body style="background-color:#f9fafb; font-family:Arial, sans-serif; padding:20px;">
      <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:12px; padding:30px; box-shadow:0 4px 10px rgba(0,0,0,0.1);">
        
        <h1 style="font-size:24px; font-weight:600; color:#111827; margin-bottom:20px;">
          Welcome, ${username} 🎉
        </h1>
  
        <p style="font-size:16px; color:#374151; margin-bottom:20px;">
          Thanks for signing up! Please verify your email address to activate your account.
        </p>
  
        <a href="${verifyUrl}" 
           style="display:inline-block; background-color:#2563eb; color:#ffffff; text-decoration:none; padding:12px 20px; border-radius:8px; font-size:16px; font-weight:500;">
          Verify Email
        </a>
  
        <p style="font-size:14px; color:#6b7280; margin-top:30px;">
          If the button above doesn’t work, copy and paste this link into your browser:
        </p>
        <p style="font-size:14px; color:#2563eb; word-break:break-all;">
          ${verifyUrl}
        </p>
  
        <p style="font-size:12px; color:#9ca3af; margin-top:40px; text-align:center;">
          © ${new Date().getFullYear()} BookBazaar. All rights reserved.
        </p>
      </div>
    </body>
    </html>
    `;
}

export function resetPasswordEmail(username, resetLink) {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Password Reset</title>
    </head>
    <body style="background-color:#f9fafb; font-family:Arial, sans-serif; padding:20px;">
      <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:12px; padding:30px; box-shadow:0 4px 10px rgba(0,0,0,0.1);">
        
        <h1 style="font-size:24px; font-weight:600; color:#111827; margin-bottom:20px;">
          Hello, ${username} 👋
        </h1>
  
        <p style="font-size:16px; color:#374151; margin-bottom:20px;">
          We received a request to reset your password. Click the button below to continue:
        </p>
  
        <a href="${resetLink}" 
           style="display:inline-block; background-color:#dc2626; color:#ffffff; text-decoration:none; padding:12px 20px; border-radius:8px; font-size:16px; font-weight:500;">
          Reset Password
        </a>
  
        <p style="font-size:14px; color:#6b7280; margin-top:30px;">
          If the button above doesn’t work, copy and paste this link into your browser:
        </p>
        <p style="font-size:14px; color:#2563eb; word-break:break-all;">
          ${resetLink}
        </p>
  
        <p style="font-size:12px; color:#9ca3af; margin-top:40px; text-align:center;">
          If you didn’t request a password reset, you can safely ignore this email.
        </p>
        <p style="font-size:12px; color:#9ca3af; margin-top:10px; text-align:center;">
          © ${new Date().getFullYear()} BookBazaar. All rights reserved.
        </p>
      </div>
    </body>
    </html>
    `;
}

export function forgotPasswordEmail(email, token) {
  const resetLink = `${process.env.CLIENT_URL}/resetPassword/${token}`;
  
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Forgot Password</title>
  </head>
  <body style="background-color:#f9fafb; font-family:Arial, sans-serif; padding:20px;">
    <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:12px; padding:30px; box-shadow:0 4px 10px rgba(0,0,0,0.1);">
      
      <h1 style="font-size:24px; font-weight:600; color:#111827; margin-bottom:20px;">
        Password Reset Requested 🔑
      </h1>

      <p style="font-size:16px; color:#374151; margin-bottom:20px;">
        Hi <strong>${email}</strong>, we received a request to reset your password.
      </p>

      <a href="${resetLink}" 
         style="display:inline-block; background-color:#16a34a; color:#ffffff; text-decoration:none; padding:12px 20px; border-radius:8px; font-size:16px; font-weight:500;">
        Reset Your Password
      </a>

      <p style="font-size:14px; color:#6b7280; margin-top:30px;">
        If the button above doesn’t work, copy and paste this link into your browser:
      </p>
      <p style="font-size:14px; color:#2563eb; word-break:break-all;">
        ${resetLink}
      </p>

      <p style="font-size:12px; color:#9ca3af; margin-top:40px; text-align:center;">
        If you didn’t request this, you can safely ignore this email.
      </p>
      <p style="font-size:12px; color:#9ca3af; margin-top:10px; text-align:center;">
        © ${new Date().getFullYear()} BookBazaar. All rights reserved.
      </p>
    </div>
  </body>
  </html>
  `;
}

  
