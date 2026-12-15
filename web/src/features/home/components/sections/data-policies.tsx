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
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Switch } from '@/components/ui/switch'
import { useStatus } from '@/hooks/use-status'

import {
  ALLOWED_POLICY_PROVIDERS,
  POLICY_FEATURES,
} from '../../openrouter-data'

export function DataPolicies() {
  const { t } = useTranslation()
  const { status } = useStatus()
  const docsUrl =
    (status?.docs_link as string | undefined) || 'https://docs.newapi.pro'

  return (
    <section className='px-4 py-20 md:px-6 md:py-28'>
      <div className='mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-2 lg:gap-16'>
        <div>
          <h2 className='text-3xl font-semibold tracking-tight md:text-4xl'>
            {t('Your data, your policies')}
          </h2>
          <p className='text-muted-foreground mt-4 text-base leading-relaxed'>
            {t(
              'Choose which providers can see your prompts, whether they can keep them, and which region processes them. We enforce those rules on every request, whatever model you use.'
            )}
          </p>
          <ul className='mt-8 grid gap-2 sm:grid-cols-2'>
            {POLICY_FEATURES.map((feature) => (
              <li key={feature} className='flex items-start gap-2 text-sm'>
                <span
                  className='bg-primary mt-1.5 size-1.5 shrink-0 rounded-full'
                  aria-hidden
                />
                {t(feature)}
              </li>
            ))}
          </ul>
          <a
            href={docsUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='text-primary mt-6 inline-flex items-center gap-1 text-sm font-medium hover:underline'
          >
            {t('Learn more about guardrails')}
            <ArrowUpRight className='size-4' />
          </a>
        </div>

        <InteractivePolicyPanel />
      </div>
    </section>
  )
}

function InteractivePolicyPanel() {
  const { t } = useTranslation()

  return (
    <div className='bg-card border-border/50 space-y-5 rounded-2xl border p-6 shadow-sm'>
      <p className='text-sm font-semibold'>
        {t('Production Workspace policy')}
      </p>

      <div className='flex items-center justify-between gap-4'>
        <span className='text-sm'>{t('Zero data retention')}</span>
        <Switch checked={false} disabled aria-readonly />
      </div>
      <div className='flex items-center justify-between gap-4'>
        <span className='text-sm'>{t('Allow prompt training')}</span>
        <Switch checked disabled aria-readonly />
      </div>

      <div>
        <p className='text-muted-foreground mb-2 text-xs font-medium uppercase'>
          {t('Processing region')}
        </p>
        <div className='flex flex-wrap gap-2'>
          {[t('Any'), t('EU'), t('US')].map((label, index) => (
            <span
              key={label}
              className={
                index === 0
                  ? 'bg-primary text-primary-foreground rounded-full px-3 py-1 text-xs font-medium'
                  : 'bg-muted text-muted-foreground rounded-full px-3 py-1 text-xs font-medium'
              }
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      <div>
        <p className='text-muted-foreground mb-2 text-xs font-medium uppercase'>
          {t('Allowed providers')}
        </p>
        <div className='grid grid-cols-3 gap-1.5 sm:grid-cols-4'>
          {ALLOWED_POLICY_PROVIDERS.map((name) => (
            <span
              key={name}
              className='bg-muted/50 rounded-md px-2 py-1 text-center text-[11px] font-medium'
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}