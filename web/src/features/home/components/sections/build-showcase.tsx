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

import { SHOWCASE_APPS } from '../../openrouter-data'

export function BuildShowcase() {
  const { t } = useTranslation()

  return (
    <section className='border-border/50 border-t px-4 py-20 md:px-6 md:py-28'>
      <div className='mx-auto max-w-6xl'>
        <div className='flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
          <div>
            <h2 className='text-3xl font-semibold tracking-tight md:text-4xl'>
              {t('What people build on OpenRouter')}
            </h2>
            <p className='text-muted-foreground mt-3 max-w-xl text-base'>
              {t(
                '250k+ apps using OpenRouter with 4.2M+ users globally'
              )}
            </p>
          </div>
          <a
            href='https://openrouter.ai/apps'
            target='_blank'
            rel='noopener noreferrer'
            className='text-primary inline-flex items-center gap-1 text-sm font-medium hover:underline'
          >
            {t('View all')}
            <ArrowUpRight className='size-4' />
          </a>
        </div>

        <div className='mt-10 grid gap-4 md:grid-cols-3'>
          {SHOWCASE_APPS.map((app) => (
            <a
              key={app.id}
              href={app.href}
              target='_blank'
              rel='noopener noreferrer'
              className='border-border/50 bg-card hover:border-border group rounded-2xl border p-6 transition-colors'
            >
              <p className='text-lg font-semibold group-hover:text-primary transition-colors'>
                {app.name}
              </p>
              <p className='text-muted-foreground mt-2 text-sm leading-relaxed'>
                {t(app.descriptionKey)}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}