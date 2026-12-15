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
import { useTranslation } from 'react-i18next'

import { AUTO_ROUTE_MIX } from '../../openrouter-data'

const PIE_COLORS = [
  'oklch(0.55 0.2 295)',
  'oklch(0.65 0.18 250)',
  'oklch(0.7 0.15 200)',
  'oklch(0.75 0.12 160)',
]

export function RoutingValue() {
  const { t } = useTranslation()

  let cumulative = 0
  const gradientStops = AUTO_ROUTE_MIX.map((slice, index) => {
    const start = cumulative
    cumulative += slice.share
    const end = cumulative
    return `${PIE_COLORS[index]} ${start}% ${end}%`
  }).join(', ')

  return (
    <section className='bg-muted/20 px-4 py-20 md:px-6 md:py-28'>
      <div className='mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16'>
        <div className='bg-card border-border/50 flex flex-col gap-4 rounded-2xl border p-6 shadow-sm'>
          <p className='text-muted-foreground font-mono text-sm'>
            model: &quot;openrouter/auto&quot;
          </p>
          <div className='flex flex-col gap-3 sm:flex-row sm:items-center'>
            <div
              className='mx-auto size-40 shrink-0 rounded-full'
              style={{
                background: `conic-gradient(${gradientStops})`,
              }}
              aria-hidden
            />
            <ul className='flex-1 space-y-2'>
              {AUTO_ROUTE_MIX.map((slice, index) => (
                <li
                  key={slice.name}
                  className='flex items-center justify-between gap-4 text-sm'
                >
                  <span className='flex items-center gap-2'>
                    <span
                      className='size-2.5 shrink-0 rounded-full'
                      style={{ background: PIE_COLORS[index] }}
                      aria-hidden
                    />
                    {slice.name}
                  </span>
                  <span className='text-muted-foreground tabular-nums'>
                    {slice.share}%
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className='border-border/50 border-t pt-4 text-sm font-medium'>
            {t('Saved this month')}
            <span className='ml-2 text-lg font-semibold tabular-nums'>
              $48,213.40
            </span>
          </p>
        </div>

        <div>
          <h2 className='text-3xl font-semibold tracking-tight md:text-4xl'>
            {t('Better, faster, cheaper. Get all three.')}
          </h2>
          <p className='text-muted-foreground mt-4 text-base leading-relaxed'>
            {t(
              'OpenRouter picks the model and provider for each request using live data from across our marketplace, so your responses come back faster, fail less, and only cost what the task needs.'
            )}
          </p>
        </div>
      </div>
    </section>
  )
}