import { Logo } from "@/shared/ui/Logot"
import { NavLink } from "react-router"
import {Search} from "lucide-react"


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
                        <input 
                            type="text" 
                            className="pl-3.5 pr-4 py-2 text-[#F5F5F5] border-[#232836] rounded-xl bg-[#151820] "
                            placeholder="Фильмы, люди..."
                        />        
                        
                        <div className="rounded-3xl bg-white px-5 py-5">
                            <Search size={24}/>
                        </div>
                    </div>
                    

                </div>
            </header>
        </>
    )
}

