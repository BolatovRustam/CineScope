import logo from '@/assets/CineScopeLogo.png'
import { Link } from 'react-router'
import { cn } from '../lib/cn'

type LogoProps = {
    className?: string
    textClassName?: string
}

export function Logo ({ className, textClassName }:LogoProps ) {
    return (
        <>
            <Link className='flex items-center gap-2.5' to={'/'}>
                <img src={logo} alt="CineScope" className={cn('h-11 w-11', className)} />
                <p className={cn(`text-[20px] font-semibold`, textClassName)}>
                    <span className='text-white'>Cine</span>
                    <span className='text-accent-default'>Scope</span>
                </p>
            </Link>

        </>
    )
}