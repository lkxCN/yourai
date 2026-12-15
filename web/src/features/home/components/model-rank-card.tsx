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
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import { getLobeIcon } from '@/lib/lobe-icon'
import { cn } from '@/lib/utils'

export type ModelRankCardData = {
  id: string
  name: string
  slug: string
  tokens: string
  change: string
  changeUp: boolean
  providerIcon: string
}

interface ModelRankCardProps {
  model: ModelRankCardData
  className?: string
}

export function ModelRankCard({ model, className }: ModelRankCardProps) {
  const { t } = useTranslation()
  return (
    <Link
      to='/pricing'
      className={cn(
        'border-border/50 bg-card hover:border-border group flex min-w-[240px] flex-col gap-4 rounded-xl border p-4 shadow-xs transition-colors md:min-w-[260px]',
        className
      )}
    >
      <div className='flex items-start gap-3'>
        <div className='bg-muted/50 flex size-10 shrink-0 items-center justify-center rounded-lg'>
          {getLobeIcon(model.providerIcon, 22)}
        </div>
        <div className='min-w-0'>
          <p className='truncate text-sm font-semibold'>{model.name}</p>
          <p className='text-muted-foreground truncate text-xs'>{model.slug}</p>
        </div>
      </div>
      <div className='mt-auto flex items-end justify-between gap-2'>
        <div>
          <p className='text-muted-foreground text-[10px] font-medium tracking-wide uppercase'>
            {t('Tokens this week')}
          </p>
          <p className='text-lg font-semibold tabular-nums'>{model.tokens}</p>
        </div>
        <div className='text-right'>
          <p className='text-muted-foreground text-[10px] font-medium tracking-wide uppercase'>
            {t('Change from last week')}
          </p>
          <p
            className={cn(
              'text-sm font-semibold tabular-nums',
              model.changeUp ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
            )}
          >
            {model.change}
          </p>
        </div>
      </div>
    </Link>
  )
}