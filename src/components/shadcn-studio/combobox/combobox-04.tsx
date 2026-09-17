'use client'

import {useId} from 'react'
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList
} from '@/components/ui/combobox'
import {
    GlassWaterIcon, LayersIcon, ShapesIcon, SlidersHorizontalIcon
} from "lucide-react"

const industries = [
    {
        value: 'Liquid Glass',
        label: 'Liquid Glass',
        icon: (
            <GlassWaterIcon
            />
        )
    },
    {
        value: 'Material',
        label: 'Material',
        icon: (
            <ShapesIcon
            />
        )
    },
    {
        value: 'Fluent',
        label: 'Fluent',
        icon: (
            <LayersIcon
            />
        )
    },
    {
        value: 'Custom',
        label: 'Custom',
        icon: (
            <SlidersHorizontalIcon
            />
        )
    },
]

const ComboboxOptionWithIIconDemo = () => {
    const id = useId()

    return (
        <div className='space-y-2 text-md'>
            <Combobox id={id} items={industries}>
                <ComboboxInput placeholder='Select a theme' showTrigger/>
                <ComboboxContent>
                    <ComboboxEmpty>Theme not found.</ComboboxEmpty>
                    <ComboboxList>
                        {item => (
                            <ComboboxItem
                                key={item.value}
                                value={item.value}
                                className='*:[svg]:text-muted-foreground flex items-center gap-2 *:[svg]:size-4'
                            >
                                {item.icon}
                                {item.label}
                            </ComboboxItem>
                        )}
                    </ComboboxList>
                </ComboboxContent>
            </Combobox>
        </div>
    )
}

export default ComboboxOptionWithIIconDemo
