export const createWelcomeEmailTemplate = (name, clientURL) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Welcome</title>
</head>

<body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,Helvetica,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0">
<tr>
<td align="center">

<table width="600" cellpadding="0" cellspacing="0"
style="background:#ffffff;margin:40px auto;border-radius:12px;overflow:hidden;">

<tr>
<td
style="background:linear-gradient(90deg,#2563eb,#7c3aed);padding:40px;text-align:center;color:white;">

<h1 style="margin:0;font-size:30px;">
Welcome to Messenger 🚀
</h1>

<p style="margin-top:10px;font-size:16px;">
We're happy to have you with us.
</p>

</td>
</tr>

<tr>
<td style="padding:40px;">

<h2 style="margin-top:0;">
Hello ${name},
</h2>

<p style="font-size:16px;color:#555;line-height:1.7;">
Thank you for creating your account.
Your account has been successfully created.
You can now start chatting with your friends in real time.
</p>

<div style="text-align:center;margin:35px 0;">

<a href="${clientURL}"
style="
background:#2563eb;
color:white;
text-decoration:none;
padding:14px 28px;
border-radius:8px;
display:inline-block;
font-size:16px;
font-weight:bold;
">

Open Messenger

</a>

</div>

<h3>What can you do now?</h3>

<ul style="color:#555;line-height:1.8;">
<li>Create your profile</li>
<li>Upload your profile picture</li>
<li>Search for friends</li>
<li>Send real-time messages</li>
<li>Create group chats</li>
<li>Share images and files</li>
</ul>

<hr style="margin:35px 0;border:none;border-top:1px solid #ddd;" />

<p style="font-size:14px;color:#777;">
If the button above doesn't work, copy this link into your browser:
</p>

<p>
<a href="${clientURL}">
${clientURL}
</a>
</p>

</td>
</tr>

<tr>
<td
style="
background:#f8f8f8;
padding:25px;
text-align:center;
font-size:13px;
color:#888;
">

<p style="margin:0;">
Messenger Team ❤️
</p>

<p style="margin-top:10px;">
© 2026 Messenger. All rights reserved.
</p>

</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>
`;
};
