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
import {
  Anthropic,
  Gemini,
  Mistral,
  OpenAI,
  OpenRouter,
} from '@lobehub/icons'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import { HERO_STATS } from '../../openrouter-data'

interface HeroProps {
  className?: string
  isAuthenticated?: boolean
}

const orbitIcons = [
  { Icon: OpenAI, className: 'top-[12%] left-[18%]' },
  { Icon: Anthropic, className: 'top-[8%] right-[20%]' },
  { Icon: Gemini, className: 'bottom-[28%] left-[10%]' },
  { Icon: Mistral, className: 'bottom-[22%] right-[12%]' },
] as const

export function Hero(props: HeroProps) {
  const { t } = useTranslation()

  return (
    <section
      className={cn(
        'relative overflow-hidden px-4 pt-6 pb-16 md:px-6 md:pt-10 md:pb-24',
        props.className
      )}
    >
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 -z-10 opacity-30 dark:opacity-15'
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 0%, oklch(0.62 0.22 295 / 35%) 0%, transparent 65%)',
        }}
      />

      <div className='mx-auto flex max-w-6xl flex-col items-center text-center'>
        <div className='relative mb-10 flex h-[min(340px,55vw)] w-full max-w-2xl items-center justify-center'>
          <div
            aria-hidden
            className='border-border/40 absolute inset-[8%] rounded-full border border-dashed'
          />
          <div
            aria-hidden
            className='border-border/30 absolute inset-[22%] rounded-full border'
          />
          {orbitIcons.map(({ Icon, className }, index) => (
            <div
              key={index}
              className={cn(
                'bg-card border-border/50 absolute flex size-11 items-center justify-center rounded-xl border shadow-sm md:size-12',
                className
              )}
            >
              <Icon size={22} />
            </div>
          ))}
          <div className='relative z-10'>
            <div className='bg-muted/30 flex size-24 items-center justify-center rounded-3xl shadow-lg md:size-28'>
              <OpenRouter size={48} />
            </div>
          </div>
        </div>

        <h1 className='max-w-3xl text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.08] font-semibold tracking-tight'>
          {t('The future is multi-model')}
        </h1>
        <p className='text-muted-foreground mt-5 max-w-2xl text-base leading-relaxed md:text-lg'>
          {t(
            'Run all your AI workloads securely on one neutral platform, with the best model at the best intelligence per dollar.'
          )}
        </p>

        <div className='mt-10 grid w-full max-w-xl grid-cols-3 gap-4 border-y py-6'>
          {HERO_STATS.map((stat) => (
            <div key={stat.labelKey}>
              <p className='text-2xl font-semibold tabular-nums md:text-3xl'>
                {stat.value}
              </p>
              <p className='text-muted-foreground mt-1 text-xs font-medium tracking-wide uppercase md:text-sm'>
                {t(stat.labelKey)}
              </p>
            </div>
          ))}
        </div>

        <div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
          {props.isAuthenticated ? (
            <Button
              size='lg'
              className='rounded-full px-6'
              render={<Link to='/keys' />}
            >
              {t('Get API key')}
            </Button>
          ) : (
            <Button
              size='lg'
              className='rounded-full px-6'
              render={<Link to='/sign-up' />}
            >
              {t('Get API key')}
            </Button>
          )}
          <Button
            size='lg'
            variant='outline'
            className='rounded-full px-6'
            render={<Link to='/pricing' />}
          >
            {t('Discover models')}
            <ArrowUpRight className='size-4' aria-hidden />
          </Button>
        </div>
      </div>
    </section>
  )
}