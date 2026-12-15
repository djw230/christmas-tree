/**
 * 轻量级错误收集：把资源加载、渲染、运行时错误收集起来，
 * 交给页面上的 DiagnosticsPanel 显示，方便手机端定位问题。
 */

export type AppErrorKind = 'render' | 'runtime' | 'resource' | 'webgl' | 'photo';

export interface AppErrorRecord {
  id: number;
  kind: AppErrorKind;
  message: string;
  detail?: string;
  time: number;
}

let records: AppErrorRecord[] = [];
let nextId = 1;
const listeners = new Set<(errors: AppErrorRecord[]) => void>();

export function getAppErrors(): AppErrorRecord[] {
  return records;
}

export function subscribeAppErrors(listener: (errors: AppErrorRecord[]) => void): () => void {
  listeners.add(listener);
  listener(records);
  return () => {
    listeners.delete(listener);
  };
}

export function reportAppError(kind: AppErrorKind, message: string, detail?: string): void {
  // 同一个错误只记录一次，避免加载超时后重复刷屏
  const exists = records.some(
    (r) => r.kind === kind && r.message === message && (r.detail || '') === (detail || '')
  );
  if (exists) return;

  const record: AppErrorRecord = {
    id: nextId++,
    kind,
    message,
    detail,
    time: Date.now(),
  };
  records = [...records, record].slice(-10);
  listeners.forEach((listener) => listener(records));
  // 仍然输出到控制台，方便用远程调试工具查看完整堆栈
  console.error(`[christmas-tree:${kind}]`, message, detail || '');
}

export function clearAppErrors(): void {
  records = [];
  listeners.forEach((listener) => listener(records));
}
