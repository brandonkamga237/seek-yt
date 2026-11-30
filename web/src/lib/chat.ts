export type Role = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  role: Role
  text: string
}

export const WELCOME: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Salut ! Dis-moi ce que tu veux apprendre en tech, ton niveau, tes préférences (langue, durée, style) et tes contraintes. Je te proposerai les créateurs YouTube qui te correspondent, en t’expliquant pourquoi.',
}

// Placeholder until the API exists: be upfront that nothing is connected yet.
export const OFFLINE_REPLY =
  'Je ne suis pas encore branché : l’API est vide pour l’instant. J’ai bien reçu ton message, mais il n’est ni analysé ni enregistré.'

export const SUGGESTIONS = [
  'Je débute en Rust, des vidéos courtes en français',
  'Apprendre Kubernetes, niveau intermédiaire',
  'Créateurs pour comprendre l’IA sans maths avancées',
  'Culture dev : architecture logicielle, sans tutoriels de 10 h',
]

export const newId = () => crypto.randomUUID()
