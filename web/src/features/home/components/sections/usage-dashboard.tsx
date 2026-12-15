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

import { useStatus } from '@/hooks/use-status'

import { DASHBOARD_MODELS } from '../../openrouter-data'

export function UsageDashboard() {
  const { t } = useTranslation()
  const { status } = useStatus()
  const docsUrl =
    (status?.docs_link as string | undefined) || 'https://docs.newapi.pro'

  const metrics = [
    { label: t('Requests'), value: '1.3M', change: '+12%' },
    { label: t('Tokens'), value: '8.4B', change: '+9%' },
    { label: t('Spend'), value: '$0', change: '' },
  ]

  return (
    <section className='bg-muted/20 px-4 py-20 md:px-6 md:py-28'>
      <div className='mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16'>
        <div>
          <h2 className='text-3xl font-semibold tracking-tight md:text-4xl'>
            {t('Your usage, models, and spend all in one place')}
          </h2>
          <p className='text-muted-foreground mt-4 text-base leading-relaxed'>
            {t(
              "Bring your own provider keys and keep the deals you've already negotiated. Every request, model, and dollar still shows up in one dashboard for your whole team."
            )}
          </p>
          <a
            href={docsUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='text-primary mt-6 inline-flex items-center gap-1 text-sm font-medium hover:underline'
          >
            {t('Learn more about dashboards')}
            <ArrowUpRight className='size-4' />
          </a>
        </div>

        <div className='bg-card border-border/50 space-y-5 rounded-2xl border p-6 shadow-sm'>
          <div className='flex items-center justify-between gap-4'>
            <span className='text-sm font-semibold'>{t('Production')}</span>
            <span className='text-muted-foreground text-xs'>
              {t('Last 14 days')}
            </span>
          </div>
          <div className='grid grid-cols-3 gap-3'>
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className='bg-muted/40 rounded-xl px-3 py-3 text-center'
              >
                <p className='text-muted-foreground text-[10px] font-medium uppercase'>
                  {metric.label}
                </p>
                <p className='text-lg font-semibold tabular-nums'>
                  {metric.value}
                </p>
                {metric.change ? (
                  <p className='text-xs font-medium text-emerald-600 dark:text-emerald-400'>
                    {metric.change}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
          <ul className='space-y-2 text-sm'>
            {DASHBOARD_MODELS.map((name) => (
              <li
                key={name}
                className='border-border/40 flex items-center justify-between border-b pb-2 last:border-0'
              >
                <span>{name}</span>
                <span
                  className='bg-primary/70 h-2 w-16 rounded-full'
                  aria-hidden
                />
              </li>
            ))}
            <li className='text-muted-foreground flex items-center justify-between pt-1'>
              <span>{t('Other')}</span>
              <span className='bg-muted h-2 w-10 rounded-full' aria-hidden />
            </li>
          </ul>
          <div className='border-border/50 border-t pt-4'>
            <p className='text-sm font-medium'>{t('Monthly budget')}</p>
            <p className='text-muted-foreground mt-1 text-sm tabular-nums'>
              $0 / $2,000
            </p>
            <p className='text-muted-foreground mt-2 text-xs'>
              {t('Alerts at 80%, stops at 100%.')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}