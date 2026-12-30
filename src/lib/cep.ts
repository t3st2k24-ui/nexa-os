// Código Postal: campo livre.
// Angola não usa um código postal numérico oficial nem o serviço brasileiro
// de geocodificação por CEP (BrasilAPI/ViaCEP), então o campo é tratado como
// texto livre de endereço e não dispara busca automática.

export function digitosDoCep(valor: string) {
  return String(valor || '').trim();
}

export function mascaraCep(valor: string) {
  return String(valor || '').trim();
}

export type EnderecoDoCep = { cidade: string; uf: string; endereco: string };

/** Angola não tem serviço de geocodificação por código postal; não preenche. */
export async function buscarCep(_cep: string): Promise<EnderecoDoCep> {
  return { cidade: '', uf: '', endereco: '' };
}

/** Troca o campo só se estiver vazio ou ainda com o que o código postal anterior pôs: o que a pessoa digitou fica. */
export function podeTrocar(atual: string, doCepAnterior?: string) {
  return !String(atual || '').trim() || (doCepAnterior !== undefined && atual === doCepAnterior);
}
