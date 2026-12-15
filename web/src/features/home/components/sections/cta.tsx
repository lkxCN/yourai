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

import { Button } from '@/components/ui/button'

interface CTAProps {
  className?: string
  isAuthenticated?: boolean
}

export function CTA(props: CTAProps) {
  const { t } = useTranslation()

  return (
    <section className='px-4 py-20 md:px-6 md:py-28'>
      <div className='mx-auto max-w-3xl text-center'>
        <h2 className='text-3xl font-semibold tracking-tight md:text-4xl'>
          {t('One API key, 700+ models.')}
        </h2>
        <p className='text-muted-foreground mx-auto mt-4 max-w-lg text-base leading-relaxed'>
          {t(
            'Send your first request in a few minutes. Pay as you go, no subscriptions.'
          )}
        </p>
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
              {t('Get started for free')}
            </Button>
          )}
          <Button
            size='lg'
            variant='outline'
            className='rounded-full px-6'
            render={<Link to='/pricing' />}
          >
            {t('Discover models')}
          </Button>
        </div>
      </div>
    </section>
  )
}