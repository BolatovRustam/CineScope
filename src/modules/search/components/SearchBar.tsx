import { Search } from 'lucide-react'
import { useEffect, useRef } from 'react'


export const SearchBar = () => {
    const inputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            const target = e.target as HTMLElement
            if (e.code === 'Slash' && target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') {
                e.preventDefault()
                inputRef.current?.focus()
            }
        } 

        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [])

    return (
        <label className="flex h-11 w-80 py-3 px-4 items-center gap-3 rounded-xl bg-[#151820] border border-[#232836]">
            <Search size={18} className='shrink-0 text-[#9298A5]'/>
            <input 
                ref={inputRef}
                type="search" 
                placeholder='Фильмы, люди...'
                className='w-full bg-transparent text-sm text-[#F5F5F5] outline-none placeholder:text-[#9298A5]'
            />
            <kbd className="rounded-md border border-[#232836] px-1.5 py-0.5 text-[12px] text-[#9298A5]">/</kbd>
        </label>
    )
}