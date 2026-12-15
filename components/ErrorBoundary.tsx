import React, { Component, ErrorInfo, ReactNode } from 'react';
import { reportAppError } from '../lib/errorReporting';
import { isWeChatBrowser } from '../lib/webglSupport';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
  errorInfo?: ErrorInfo;
}

const openLiteMode = () => {
  const url = new URL(window.location.href);
  url.searchParams.set('lite', '1');
  window.location.href = url.toString();
};

const DefaultFallback: React.FC<{ error?: Error; errorInfo?: ErrorInfo }> = ({ error, errorInfo }) => {
  const detail = [
    error ? `${error.name}: ${error.message}` : '未知错误',
    error?.stack || '',
    errorInfo?.componentStack ? `Component stack:${errorInfo.componentStack}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const copyDetail = async () => {
    const text = `${detail}\n\nURL: ${window.location.href}\nUA: ${navigator.userAgent}`;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        window.prompt('请复制下面的错误信息：', text);
      }
    } catch {
      window.prompt('请复制下面的错误信息：', text);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center p-5"
      style={{ background: '#070b18', color: '#fff4dd' }}
    >
      <div
        className="w-full max-w-lg rounded-2xl border p-5"
        style={{
          background: 'rgba(10,14,30,0.94)',
          borderColor: 'rgba(255,116,116,0.45)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.55)',
          fontFamily: "'Noto Serif SC', 'Playfair Display', serif",
        }}
      >
        <h1 className="font-display text-2xl italic" style={{ color: '#ffd98a' }}>
          页面渲染失败
        </h1>
        <p className="mt-3 text-sm leading-relaxed" style={{ color: 'rgba(255,244,221,0.8)' }}>
          3D 场景或页面组件在初始化时发生了错误。请先尝试重新加载；如果仍然失败，可以把下面的错误信息截图或复制下来。
        </p>
        {isWeChatBrowser() ? (
          <p className="mt-2 text-sm leading-relaxed" style={{ color: '#ffd98a' }}>
            检测到微信 / QQ 内置浏览器，建议点击右上角菜单选择“在浏览器打开”（推荐 Chrome / Safari）。
          </p>
        ) : null}

        <div
          className="mt-3 max-h-[38vh] overflow-auto whitespace-pre-wrap break-all rounded-lg border p-2 text-[11px] leading-relaxed custom-scrollbar"
          style={{ borderColor: 'rgba(255,255,255,0.12)', color: 'rgba(255,230,224,0.78)', background: 'rgba(0,0,0,0.2)' }}
        >
          {detail || '没有可显示的错误堆栈'}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-lg px-3 py-1.5 text-xs font-medium"
            style={{ background: 'rgba(255,205,110,0.18)', border: '1px solid rgba(255,205,110,0.45)', color: '#ffdd99' }}
          >
            重新加载
          </button>
          <button
            type="button"
            onClick={openLiteMode}
            className="rounded-lg px-3 py-1.5 text-xs font-medium"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.18)', color: 'rgba(255,255,255,0.8)' }}
          >
            切换到轻量模式
          </button>
          <button
            type="button"
            onClick={copyDetail}
            className="rounded-lg px-3 py-1.5 text-xs font-medium"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.18)', color: 'rgba(255,255,255,0.8)' }}
          >
            复制错误信息
          </button>
        </div>
      </div>
    </div>
  );
};

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ error, errorInfo });
    reportAppError(
      'render',
      error.message || String(error),
      `${error.stack || ''}\nComponent stack:${errorInfo.componentStack || ''}`
    );
    console.error('Uncaught error in component:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback !== undefined) return this.props.fallback;
      return <DefaultFallback error={this.state.error} errorInfo={this.state.errorInfo} />;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
