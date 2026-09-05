import { createClientFromRequest } from 'npm:@base44/sdk@0.8.44';

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    const payload = await req.json().catch(() => ({}));
    const postId = payload.post_id;
    if (!postId || typeof postId !== 'string') {
      return Response.json({ error: 'post_id is required' }, { status: 400 });
    }

    const record = await base44.entities.BlogPost.get(postId);
    const post = record?.data ?? record;
    if (!post || post.status !== 'published') {
      return Response.json({ error: 'Post not found or not published' }, { status: 404 });
    }

    const subs = await base44.entities.BlogSubscriber.list('created_date', 500);
    const origin = new URL(req.url).origin;
    const postUrl = `${origin}/blog/${post.slug}`;
    const subject = `New on the Star Makers blog: ${post.title}`;
    const bodyHtml = `<div style="background:#0A0A0A;color:#fff;padding:40px;border-radius:16px;font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto">
      <p style="color:#FFD400;letter-spacing:3px;font-size:12px;text-transform:uppercase;margin:0 0 8px">Star Makers Blog</p>
      <h1 style="font-size:24px;margin:0 0 16px">${post.title}</h1>
      <p style="color:#bbbbbb;line-height:1.7;margin:0 0 24px">${post.excerpt || 'A new post just went live on the Star Makers blog.'}</p>
      <a href="${postUrl}" style="display:inline-block;background:#FFD400;color:#000;font-weight:bold;padding:12px 28px;border-radius:999px;text-decoration:none">Read the post</a>
    </div>`;

    let sent = 0;
    let failed = 0;
    for (const s of subs) {
      const email = s?.data?.email ?? s?.email;
      if (!email) continue;
      try {
        await base44.asServiceRole.integrations.Core.SendEmail({ to: email, subject, body: bodyHtml });
        sent++;
      } catch {
        failed++;
      }
    }
    return Response.json({ sent, failed, total: subs.length });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}