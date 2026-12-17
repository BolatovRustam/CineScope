import { Logo } from "@/shared/ui/Logo";
import { NavLink } from "react-router";


const NAV = [
    { title: 'О проекте', to: '/about' },
    { title: 'Конфиденциальность', to: '/privacy' },
    { title: 'Контакты', to: '/contacts' },
]


export default function Footer() {
    return (
        <>
            <footer className="border-t border-[#1A1E27] bg-[#0D0F14]/90 text-[13px]">
                <div className="container-page flex items-center justify-between">

                    <div className="flex items-center gap-3.5">
                        <Logo />
                        <p className="pl-3.5 border-l border-text-secondary text-text-secondary">Исследуй мир кино</p>
                    </div>

                    <nav className="text-text-secondary">
                            <ul className="flex gap-5">
                            { NAV.map(el => (
                                <li key={el.to}>
                                    <NavLink
                                        to={el.to}
                                    >
                                        {el.title}
                                    </NavLink>
                                </li>
                            )) }
                        </ul>
                    </nav>

                    <div className="flex gap-2.5 text-text-secondary">
                        <div>
                            <p>тут Лого</p>
                            <img src="" alt="" />
                        </div>
                        
                        <p>Этот продукт использует TMDB API, но не одобрен и не сертифицирован TMDB.</p>
                    </div>

                </div>


                
            </footer>
        </>
    )
}