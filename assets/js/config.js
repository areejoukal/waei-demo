// إعدادات وعي المركزية: عنوان API ودوال تعقيم HTML.
// محليا (localhost أو فتح الصفحات كملفات) يتصل الفرونت بباك إند Laravel على المنفذ 8000.
// عند النشر على نفس النطاق يستخدم مسارا نسبيا /api دون أي تعديل.
// إذا فصلت النطاقات عند النشر (فرونت على نطاق وباك إند على نطاق آخر)،
// غيّري قيمة apiBase في فرع النشر أدناه إلى عنوان الباك إند الكامل،
// مثال: 'https://api.example.com/api' وapiOrigin إلى 'https://api.example.com'.
(function () {
    var host = window.location.hostname;
    var isLocal = window.location.protocol === 'file:' || host === 'localhost' || host === '127.0.0.1';

    function escapeHtml(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    window.WAEI_CONFIG = {
        apiBase: isLocal ? 'http://localhost:8000/api' : '/api',
        apiOrigin: isLocal ? 'http://localhost:8000' : '',
        escapeHtml: escapeHtml,
        escapeAttribute: escapeHtml
    };
    window.escapeHtml = escapeHtml;
    window.escapeAttribute = escapeHtml;
})();
// صورة افتراضية محلية بالحرف الأول، دون إرسال اسم المستخدم لخدمة خارجية
window.WAEI_CONFIG.avatarFor = function (name) {
  const initial = (name || 'م').trim().charAt(0) || 'م';
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><rect width='200' height='200' fill='#2C4A4A'/><text x='50%' y='54%' font-size='90' fill='#ffffff' text-anchor='middle' dominant-baseline='middle' font-family='sans-serif'>${initial}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
};
