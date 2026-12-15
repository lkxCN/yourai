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
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

import {
  FEATURED_MODELS,
  MODEL_CATEGORY_TABS,
} from '../../openrouter-data'
import { ModelRankCard } from '../model-rank-card'

export function ModelsShowcase() {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState('text')

  return (
    <section className='px-4 py-20 md:px-6 md:py-28'>
      <div className='mx-auto max-w-6xl'>
        <header>
          <h2 className='text-3xl font-semibold tracking-tight md:text-4xl'>
            {t('One API for every model')}
          </h2>
          <p className='text-muted-foreground mt-4 max-w-2xl text-base leading-relaxed'>
            {t(
              '700+ models for text, images, video, audio, and more from 100+ providers.'
            )}
          </p>
        </header>

        <Tabs value={activeTab} onValueChange={setActiveTab} className='mt-10'>
          <TabsList className='mb-6 flex h-auto w-full flex-wrap justify-start gap-1 bg-transparent p-0'>
            {MODEL_CATEGORY_TABS.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className='data-[state=active]:bg-muted rounded-full px-3 py-1.5 text-xs md:text-sm'
              >
                {t(tab.labelKey)} {tab.count}
              </TabsTrigger>
            ))}
          </TabsList>

          {MODEL_CATEGORY_TABS.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className='mt-0'>
              {tab.id === 'text' ? (
                <div className='flex gap-4 overflow-x-auto pb-2'>
                  {FEATURED_MODELS.map((model) => (
                    <ModelRankCard key={model.id} model={model} />
                  ))}
                </div>
              ) : (
                <p className='text-muted-foreground py-8 text-sm'>
                  {t(
                    'Explore models in this category on the pricing page.'
                  )}
                </p>
              )}
            </TabsContent>
          ))}
        </Tabs>

        <Button
          variant='ghost'
          className='text-primary mt-6 gap-1 px-0 hover:bg-transparent'
          render={<Link to='/pricing' />}
        >
          {t('Compare models')}
          <ArrowUpRight className='size-4' />
        </Button>
      </div>
    </section>
  )
}