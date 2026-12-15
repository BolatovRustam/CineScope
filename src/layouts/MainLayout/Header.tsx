import { SearchBar } from "@/modules/search/components/SearchBar"
import { Logo } from "@/shared/ui/Logot"
import { NavLink } from "react-router"



const HEAD = [
    { title: 'Главная', to: '/' },
    { title: 'Фильмы', to: '/movies' },
    { title: 'Избранное', to: '/favorites' },
]


export default function Header () {
    return (
        <>
            <header className="border-b border-[#1A1E27] bg-[#0D0F14]/90">
                <div className="container-page flex items-center justify-between py-3.5">

                    {/* Лого + навигация */}

                    <div className="flex items-center gap-7">
                        <Logo />

                        <nav>
                            <ul className="flex gap-1">    
                                { HEAD.map(el => (
                                    <li key={el.to} >
                                        <NavLink 
                                            to={el.to} 
                                            end={el.to === '/'}
                                            className={({isActive}) => 
                                                `flex h-10 items-center rounded-[10px] px-3.5 text-sm font-semibold transition-colors ${
                                                    isActive ? 'bg-[#1B1F29] text-[#F5F5F5]' : 'text-[#9298A5] hover:bg-[#151820] hover:text-[#F5F5F5]'
                                                }`
                                            }
                                        >
                                            {el.title}
                                        </NavLink>
                                    </li>
                                )) }
                            </ul>
                        </nav>
                    </div>

                    {/* Поиск и Профиль */}

                    <div className="flex items-center gap-3">
                        <SearchBar />
                        
                        <div className="flex items-center justify-center w-11 h-11 rounded-4xl border-2 border-[#232836] bg-linear-135 from-[#E5A00D] to-[#8A3A12]  font-bold cursor-pointer">Р</div>
                    </div>
                    

                </div>
            </header>
        </>
    )
}

// bg-[#E5A00D]
