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
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { useStatus } from '@/hooks/use-status'

import { FAILOVER_PROVIDERS } from '../../openrouter-data'

export function FailoverSection() {
  const { t } = useTranslation()
  const { status } = useStatus()
  const docsUrl =
    (status?.docs_link as string | undefined) || 'https://docs.newapi.pro'

  return (
    <section className='px-4 py-20 md:px-6 md:py-28'>
      <div className='mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16'>
        <div>
          <h2 className='text-3xl font-semibold tracking-tight md:text-4xl'>
            {t('Stay up through outages and rate limits')}
          </h2>
          <p className='text-muted-foreground mt-4 text-base leading-relaxed'>
            {t(
              "Failover is on by default, so you don't write retry logic or pay for failed requests. You can also add your own provider keys for extra capacity."
            )}
          </p>
          <a
            href={docsUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='text-primary mt-6 inline-flex items-center gap-1 text-sm font-medium hover:underline'
          >
            {t('See how failover works')}
            <ArrowUpRight className='size-4' />
          </a>
        </div>

        <div className='bg-card border-border/50 rounded-2xl border p-6 shadow-sm'>
          <p className='text-muted-foreground mb-4 text-center text-xs font-medium tracking-wide uppercase'>
            {t('Through OpenRouter')}
          </p>
          <div className='grid grid-cols-3 gap-2'>
            {FAILOVER_PROVIDERS.map((name) => (
              <span
                key={name}
                className='bg-muted/50 text-foreground rounded-lg px-3 py-2 text-center text-xs font-medium'
              >
                {name}
              </span>
            ))}
          </div>
          <div className='my-4 flex justify-center' aria-hidden>
            <ArrowRight className='text-muted-foreground size-5 rotate-90' />
          </div>
          <p className='bg-primary/10 text-primary rounded-xl py-3 text-center text-sm font-semibold'>
            OpenRouter
          </p>
        </div>
      </div>
    </section>
  )
}