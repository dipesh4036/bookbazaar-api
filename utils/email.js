import { Resend } from "resend";


const resend = new Resend(process.env.RESEND_API_KEY);

export const result = async (email, subject, html) => {
    const {data, error} = await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: email,
    subject: subject,
    html: html,
    });
    return {data, error}
}

