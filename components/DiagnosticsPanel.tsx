import React, { useEffect, useMemo, useState } from 'react';
import {
  AppErrorKind,
  AppErrorRecord,
  getAppErrors,
  subscribeAppErrors,
} from '../lib/errorReporting';
import { WebGLInfo, isWeChatBrowser } from '../lib/webglSupport';

const KIND_LABEL: Record<AppErrorKind, string> = {
  render: '渲染错误',
  runtime: '脚本错误',
  resource: '资源加载失败',
  webgl: 'WebGL 错误',
  photo: '照片加载失败',
};

const DiagnosticsPanel: React.FC<{ webgl: WebGLInfo }> = ({ webgl }) => {
  const [errors, setErrors] = useState<AppErrorRecord[]>(() => getAppErrors());
  const [hidden, setHidden] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => subscribeAppErrors(setErrors), []);

  // 有新的错误时重新展开，避免用户之前点过关闭后看不到新问题
  useEffect(() => {
    if (errors.length > 0) setHidden(false);
  }, [errors.length]);

  const inWeChat = useMemo(() => isWeChatBrowser(), []);

  if (errors.length === 0 || hidden) return null;

  const diagnosticsText = [
    `URL: ${window.location.href}`,
    `UA: ${navigator.userAgent}`,
    `WebGL2: ${webgl.supported ? 'supported' : 'unsupported'}${webgl.renderer ? ` / ${webgl.renderer}` : ''}${webgl.reason ? ` / ${webgl.reason}` : ''}`,
    `DPR: ${window.devicePixelRatio}, viewport: ${window.innerWidth}x${window.innerHeight}`,
    ...errors.map(
      (e) =>
        `[${KIND_LABEL[e.kind]}] ${e.message}${e.detail ? `\n${e.detail}` : ''}`
    ),
  ].join('\n');

  const copyDiagnostics = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(diagnosticsText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = diagnosticsText;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('复制失败，请手动复制下面的诊断信息：', diagnosticsText);
    }
  };

  const goLite = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('lite', '1');
    window.location.href = url.toString();
  };

  return (
    <div
      role="alert"
      className="fixed inset-x-3 bottom-3 z-[200] mx-auto max-w-2xl rounded-xl border p-3 text-left shadow-2xl"
      style={{
        background: 'rgba(26,10,12,0.96)',
        borderColor: 'rgba(255,116,116,0.55)',
        color: '#ffe6e0',
        backdropFilter: 'blur(12px)',
        fontFamily: "'Noto Serif SC', 'Playfair Display', serif",
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold tracking-wide">加载 / 渲染出现异常</div>
          <div className="mt-0.5 text-[11px]" style={{ color: 'rgba(255,230,224,0.62)' }}>
            已捕获 {errors.length} 个问题，可截图或复制下面的信息发给开发者
          </div>
        </div>
        <button
          type="button"
          onClick={() => setHidden(true)}
          className="shrink-0 rounded-lg border px-2 py-0.5 text-[11px]"
          style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.7)' }}
        >
          关闭
        </button>
      </div>

      <div className="mt-2 max-h-[30vh] space-y-1 overflow-y-auto pr-0.5 custom-scrollbar">
        {errors.map((e) => (
          <div
            key={e.id}
            className="rounded-lg border p-2 text-[11px] leading-relaxed"
            style={{ borderColor: 'rgba(255,120,120,0.22)', background: 'rgba(0,0,0,0.2)' }}
          >
            <div className="font-semibold" style={{ color: '#ffb3a5' }}>
              {KIND_LABEL[e.kind]}：{e.message}
            </div>
            {e.detail ? (
              <div
                className="mt-1 whitespace-pre-wrap break-all"
                style={{ color: 'rgba(255,230,224,0.68)' }}
              >
                {e.detail.length > 1200 ? `${e.detail.slice(0, 1200)}…` : e.detail}
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <div className="mt-2 text-[10px] leading-relaxed" style={{ color: 'rgba(255,230,224,0.58)' }}>
        WebGL2：{webgl.supported ? '支持' : '不支持'}
        {webgl.renderer ? ` · ${webgl.renderer}` : ''}
        {webgl.reason ? `（${webgl.reason}）` : ''}
        <br />
        {inWeChat ? '检测到微信/QQ 内置浏览器；如无法渲染，请点右上角“…”→“在浏览器打开”（推荐 Chrome / Safari）。' : ''}
        当前地址：{window.location.href}
      </div>

      <div className="mt-2 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-lg px-3 py-1.5 text-[11px] font-medium"
          style={{ background: 'rgba(255,205,110,0.18)', border: '1px solid rgba(255,205,110,0.45)', color: '#ffdd99' }}
        >
          重新加载
        </button>
        <button
          type="button"
          onClick={goLite}
          className="rounded-lg px-3 py-1.5 text-[11px] font-medium"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.18)', color: 'rgba(255,255,255,0.8)' }}
        >
          切换到轻量模式
        </button>
        <button
          type="button"
          onClick={copyDiagnostics}
          className="rounded-lg px-3 py-1.5 text-[11px] font-medium"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.18)', color: 'rgba(255,255,255,0.8)' }}
        >
          {copied ? '已复制 ✓' : '复制诊断信息'}
        </button>
      </div>
    </div>
  );
};

export default DiagnosticsPanel;
