import logo from '@/assets/CineScopeLogo.png'
import { Link } from 'react-router'

export function Logo () {
    return (
        <>
            <Link className='flex items-center gap-2.5' to={'/'}>
                <img src={logo} alt="CineScope" className='h-8 w-8' />
                <p className='text-[20px] font-semibold'>
                    <span className='text-white'>Cine</span>
                    <span className='text-accent-default'>Scope</span>
                </p>
            </Link>

        </>
    )
}