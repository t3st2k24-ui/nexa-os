// Barramento leve de reatividade entre todos os módulos do NEXA OS sem exigir F5.

type SyncListener = (detail: { domains: string[]; ts: number }) => void;

const listeners = new Set<SyncListener>();

export function emitNexaOSSync(domains: string[] = ['all']) {
  const detail = { domains, ts: Date.now() };
  listeners.forEach((fn) => {
    try {
      fn(detail);
    } catch {}
  });
}

export function subscribeNexaOSSync(fn: SyncListener): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
