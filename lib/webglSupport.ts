/**
 * 启动前的 WebGL 能力探测，以及常见内嵌浏览器的识别。
 * three.js（当前版本）的 3D 场景需要 WebGL2。
 */

export interface WebGLInfo {
  supported: boolean;
  reason?: string;
  renderer?: string;
  vendor?: string;
  maxTextureSize?: number;
}

let cached: WebGLInfo | null = null;

export function detectWebGLSupport(force = false): WebGLInfo {
  if (cached && !force) return cached;

  if (typeof document === 'undefined') {
    cached = { supported: false, reason: '当前环境没有 document，无法创建 WebGL 上下文' };
    return cached;
  }

  try {
    const canvas = document.createElement('canvas');
    const gl2 = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) as WebGL2RenderingContext | null;
    if (!gl2) {
      const gl1 = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      cached = {
        supported: false,
        reason: gl1
          ? '浏览器只支持 WebGL 1，当前 3D 场景需要 WebGL 2'
          : '浏览器无法创建 WebGL 上下文（可能被禁用或设备不支持）',
      };
      return cached;
    }

    const debugInfo = gl2.getExtension('WEBGL_debug_renderer_info');
    const renderer = debugInfo
      ? String(gl2.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL))
      : String(gl2.getParameter(gl2.RENDERER));
    const vendor = debugInfo
      ? String(gl2.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL))
      : String(gl2.getParameter(gl2.VENDOR));

    cached = {
      supported: true,
      renderer,
      vendor,
      maxTextureSize: gl2.getParameter(gl2.MAX_TEXTURE_SIZE) as number,
    };

    // 探测用的上下文立即释放，避免占用移动端有限的 WebGL 上下文名额
    const lose = gl2.getExtension('WEBGL_lose_context');
    lose?.loseContext();
    return cached;
  } catch (error) {
    cached = {
      supported: false,
      reason: error instanceof Error ? error.message : String(error),
    };
    return cached;
  }
}

export function isWeChatBrowser(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /MicroMessenger/i.test(navigator.userAgent);
}

export function isMobileBrowser(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
}
