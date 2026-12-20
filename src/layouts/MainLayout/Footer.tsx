import { Logo } from "@/shared/ui/Logo";
import { Link, NavLink } from "react-router";
import TMDB_logo from '@/assets/TMDB-Logo.svg'


const NAV = [
    { title: 'О проекте', to: '/about' },
    { title: 'Конфиденциальность', to: '/privacy' },
    { title: 'Контакты', to: '/contacts' },
]


export default function Footer() {
    return (
        <>
            <footer className="border-t border-[#1A1E27] bg-[#0D0F14]/90 text-[13px]">
                <div className="container-page flex items-center justify-between py-8.5">

                    <div className="flex items-center gap-3.5">
                        <Logo className="h-6 w-6" textClassName="text-[16px]" />
                        <p className="pl-3.5 border-l border-text-secondary text-text-secondary">Исследуй мир кино</p>
                    </div>

                    <nav>
                            <ul className="flex gap-5">
                            { NAV.map(el => (
                                <li 
                                    key={el.to}
                                    className="text-text-secondary hover:text-white transition-colors"
                                >
                                    <NavLink
                                        to={el.to}
                                    >
                                        {el.title}
                                    </NavLink>
                                </li>
                            )) }
                        </ul>
                    </nav>

                    <div className="flex items-center gap-2.5 text-text-secondary">
                        <Link to={'https://www.themoviedb.org/'}>
                            <img src={TMDB_logo} alt="TMB_logo" className="w-7 h-7" />
                        </Link>
                        
                        <p>Этот продукт использует TMDB API, но не одобрен и не сертифицирован TMDB.</p>
                    </div>

                </div>


                
            </footer>
        </>
    )
}