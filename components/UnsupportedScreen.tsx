import React from 'react';
import { WebGLInfo, isWeChatBrowser } from '../lib/webglSupport';

const UnsupportedScreen: React.FC<{ info: WebGLInfo }> = ({ info }) => {
  const inWeChat = isWeChatBrowser();
  const tryLite = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('lite', '1');
    window.location.href = url.toString();
  };

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center p-5"
      style={{ background: '#070b18', color: '#fff4dd' }}
    >
      <div
        className="w-full max-w-md rounded-2xl border p-5"
        style={{
          background: 'rgba(10,14,30,0.92)',
          borderColor: 'rgba(255,217,138,0.3)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.55)',
          fontFamily: "'Noto Serif SC', 'Playfair Display', serif",
        }}
      >
        <h1 className="font-display text-2xl italic" style={{ color: '#ffd98a' }}>
          无法启动 3D 圣诞树
        </h1>
        <p className="mt-3 text-sm leading-relaxed" style={{ color: 'rgba(255,244,221,0.8)' }}>
          当前浏览器无法创建 WebGL2 上下文，因此 3D 圣诞树无法渲染。
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed" style={{ color: 'rgba(255,244,221,0.78)' }}>
          <li>请使用最新版的 <strong>Chrome</strong> 或 <strong>Safari</strong> 打开。</li>
          <li>
            如果是在微信 / QQ / 抖音等内置浏览器中打开，请点右上角菜单，选择
            <strong>“在浏览器打开”</strong>。
          </li>
          <li>部分老旧手机的浏览器不支持 WebGL2，可以尝试换一台设备或更新系统浏览器。</li>
        </ul>
        {inWeChat ? (
          <div
            className="mt-3 rounded-lg border p-2 text-xs leading-relaxed"
            style={{ borderColor: 'rgba(255,217,138,0.25)', color: '#ffd98a', background: 'rgba(255,217,138,0.06)' }}
          >
            检测到当前是微信 / QQ 内置浏览器，建议直接改用 Chrome 或 Safari。
          </div>
        ) : null}
        <div
          className="mt-3 break-all rounded-lg border p-2 text-[11px] leading-relaxed"
          style={{ borderColor: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.55)', background: 'rgba(0,0,0,0.18)' }}
        >
          原因：{info.reason || '未知'}
          <br />
          UA：{navigator.userAgent}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-lg px-3 py-1.5 text-xs font-medium"
            style={{ background: 'rgba(255,205,110,0.18)', border: '1px solid rgba(255,205,110,0.45)', color: '#ffdd99' }}
          >
            重新检测
          </button>
          <button
            type="button"
            onClick={tryLite}
            className="rounded-lg px-3 py-1.5 text-xs font-medium"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.18)', color: 'rgba(255,255,255,0.8)' }}
          >
            以轻量模式重试
          </button>
        </div>
      </div>
    </div>
  );
};

export default UnsupportedScreen;
