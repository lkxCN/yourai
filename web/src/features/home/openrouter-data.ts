/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/

export const HERO_STATS = [
  { value: '1100T+', labelKey: 'monthly tokens' },
  { value: '15M+', labelKey: 'users' },
  { value: '700+', labelKey: 'models' },
] as const

export const TEAM_LOGOS = [
  'Replit',
  'Cline',
  'Cursor',
  'Vercel',
  'Notion',
  'Perplexity',
  'Zed',
  'Continue',
] as const

export const MODEL_CATEGORY_TABS = [
  { id: 'text', labelKey: 'Text', count: 325 },
  { id: 'image', labelKey: 'Image', count: 67 },
  { id: 'video', labelKey: 'Video', count: 33 },
  { id: 'speech', labelKey: 'Speech', count: 47 },
  { id: 'transcription', labelKey: 'Transcription', count: 37 },
  { id: 'embeddings', labelKey: 'Embeddings', count: 41 },
  { id: 'rerank', labelKey: 'Rerank', count: 13 },
  { id: 'decisions', labelKey: 'Decisions', count: 39 },
  { id: 'audio', labelKey: 'Audio', count: 4 },
] as const

export const FEATURED_MODELS = [
  {
    id: 'deepseek-v41-flash-1017',
    name: 'DeepSeek V4.1 Flash 1017',
    slug: 'deepseek/deepseek-v4.1-flash-1017',
    tokens: '89.8T',
    change: '+11%',
    changeUp: true,
    providerIcon: 'DeepSeek.Color',
  },
  {
    id: 'glm-53-flash',
    name: 'GLM 5.3 Flash',
    slug: 'z-ai/glm-5.3-flash',
    tokens: '14.9T',
    change: '+13%',
    changeUp: true,
    providerIcon: 'Zhipu',
  },
  {
    id: 'deepseek-v41-flash',
    name: 'DeepSeek V4.1 Flash',
    slug: 'deepseek/deepseek-v4.1-flash',
    tokens: '13T',
    change: '-4%',
    changeUp: false,
    providerIcon: 'DeepSeek.Color',
  },
  {
    id: 'claude-opus-55',
    name: 'Claude Opus 5.5',
    slug: 'anthropic/claude-opus-5.5',
    tokens: '11.6T',
    change: '+14%',
    changeUp: true,
    providerIcon: 'Claude.Color',
  },
  {
    id: 'gpt-6-luna',
    name: 'GPT-6 Luna',
    slug: 'openai/gpt-6-luna',
    tokens: '9.1T',
    change: '+16%',
    changeUp: true,
    providerIcon: 'OpenAI',
  },
  {
    id: 'kimi-k31-pro',
    name: 'Kimi K3.1 Pro',
    slug: 'moonshotai/kimi-k3.1-pro',
    tokens: '8.6T',
    change: '+67%',
    changeUp: true,
    providerIcon: 'Moonshot.Color',
  },
] as const

export const AUTO_ROUTE_MIX = [
  { name: 'Claude Opus 5.5', share: 5 },
  { name: 'Grok 4.7', share: 10 },
  { name: 'Gemini 3.8 Flash', share: 25 },
  { name: 'DeepSeek V4.1 Flash', share: 60 },
] as const

export const FAILOVER_PROVIDERS = [
  'Anthropic',
  'Amazon Bedrock',
  'Google Vertex',
] as const

export const DASHBOARD_MODELS = [
  'Claude Opus 5.5',
  'GPT-6.1 Sol',
  'Gemini 4 Argon',
] as const

export const POLICY_FEATURES = [
  'SSO and SCIM',
  'Zero data retention',
  'EU & US in-region routing',
  'Workspaces and budgets',
  'Bring your own keys',
  'Audit logs',
  'Private endpoints & providers',
  'Uptime SLAs',
] as const

export const ALLOWED_POLICY_PROVIDERS = [
  'Anthropic',
  'OpenAI',
  'Google Vertex',
  'Amazon Bedrock',
  'Azure',
  'Mistral',
  'DeepSeek',
  'Groq',
  'Together',
  'Fireworks',
  'Cerebras',
  'Cloudflare',
  'DeepInfra',
] as const

export const SHOWCASE_APPS = [
  {
    id: 'replit',
    name: 'Replit',
    descriptionKey:
      'The easiest way to go from idea to app',
    href: 'https://replit.com',
  },
  {
    id: 'hermes',
    name: 'Hermes Agent',
    descriptionKey: 'An autonomous agent that grows with you',
    href: 'https://github.com/NousResearch/hermes-agent',
  },
  {
    id: 'cline',
    name: 'Cline',
    descriptionKey: 'The open-source AI coding agent',
    href: 'https://cline.bot',
  },
] as const