// UEH Admin Hub gửi vé tới đây. Đổi vé lấy quyền rồi tạo phiên, người dùng không phải nhập mật khẩu.
const { hubCall, makeToken, sessionCookie } = require('./_lib');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  if (req.method !== 'POST') return res.status(405).send('Hãy mở ứng dụng này từ UEH Admin Hub.');
  if (!process.env.SESSION_SECRET) return res.status(500).send('Thiếu biến môi trường SESSION_SECRET');
  try {
    const d = await hubCall({ ticket: String((req.body || {}).ticket || '') });
    if (!d) return res.status(401).send('Phiên mở từ Hub đã hết hạn hoặc bạn chưa được giao ứng dụng này. Hãy đóng tab rồi mở lại từ Hub.');
    res.setHeader('Set-Cookie', sessionCookie(makeToken(d.user.username, d.grant)));
    res.setHeader('Location', '/');
    return res.status(303).end();
  } catch (e) {
    console.error(e);
    return res.status(502).send('Không kết nối được máy chủ của Hub. Hãy thử lại sau.');
  }
};
