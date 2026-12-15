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

import { TEAM_LOGOS } from '../../openrouter-data'

export function TeamsMarquee() {
  const { t } = useTranslation()
  const logos = [...TEAM_LOGOS, ...TEAM_LOGOS]

  return (
    <section className='border-border/50 border-y px-4 py-14 md:px-6'>
      <div className='mx-auto max-w-6xl'>
        <h2 className='text-muted-foreground text-center text-sm font-medium tracking-wide md:text-base'>
          {t('Teams that build on OpenRouter')}
        </h2>
        <div className='relative mt-8 overflow-hidden'>
          <div className='animate-marquee flex w-max gap-12 pr-12'>
            {logos.map((name, index) => (
              <span
                key={`${name}-${index}`}
                className='text-muted-foreground/70 shrink-0 text-lg font-semibold tracking-tight md:text-xl'
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}