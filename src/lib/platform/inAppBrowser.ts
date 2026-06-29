/**
 * Detecção de navegadores embutidos (in-app browsers / webviews).
 *
 * Por quê: quando o app é aberto DENTRO de um app social (LinkedIn, Instagram,
 * Facebook…), o microfone costuma ser bloqueado pelo webview — `getUserMedia`
 * falha por mais que o usuário toque em "Permitir". As gravações de sessão
 * mostraram usuários presos nesse loop ("Permitir" → erro → "Tentar novamente").
 *
 * A detecção é por user agent: cada app injeta uma assinatura própria. Não é
 * infalível (UAs mudam), mas cobre os casos reais de tráfego. Na dúvida,
 * preferimos NÃO acusar (retornar null) a dar falso positivo num navegador real.
 */

interface InAppBrowserInfo {
  /** Nome amigável do app hospedeiro, para exibir ao usuário. */
  name: string
}

const SIGNATURES: { test: RegExp; name: string }[] = [
  { test: /LinkedInApp/i, name: 'LinkedIn' },
  { test: /Instagram/i, name: 'Instagram' },
  { test: /FBAN|FBAV|FB_IAB/i, name: 'Facebook' },
  { test: /Messenger/i, name: 'Messenger' },
  { test: /\bLine\//i, name: 'LINE' },
  { test: /Twitter/i, name: 'Twitter' },
  { test: /\bSnapchat\b/i, name: 'Snapchat' },
  // TikTok injeta musical_ly / Bytedance / aweme no UA.
  { test: /musical_ly|Bytedance|aweme/i, name: 'TikTok' },
  { test: /\bWhatsApp\b/i, name: 'WhatsApp' },
  { test: /\bKAKAOTALK\b/i, name: 'KakaoTalk' },
]

/**
 * Retorna informações do navegador embutido se o app estiver rodando dentro de
 * um webview de app conhecido; caso contrário, `null` (navegador comum).
 */
export function detectInAppBrowser(): InAppBrowserInfo | null {
  if (typeof navigator === 'undefined') return null
  const ua = navigator.userAgent || ''
  for (const { test, name } of SIGNATURES) {
    if (test.test(ua)) return { name }
  }
  return null
}
