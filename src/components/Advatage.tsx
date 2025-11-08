
import { useThemeStore } from '../store/themeStore';
import next from "../assets/images/advantage/devicon_nextjs.png"
import tableaue from "../assets/images/advantage/logos_tableau-icon.png"
import react from "../assets/images/advantage/material-icon-theme_react (1).png"
import figma from "../assets/images/advantage/devicon_figma.png"
import taildwind from "../assets/images/advantage/devicon_tailwindcss.png"
import airflow from "../assets/images/advantage/logos_airflow-icon.png"
const data = [
    {
        id: 1,
        image: next ,
        title: "75%",
        name: "Next Js"
    },
    {
        id: 2,
        image: react,
        title: "90%",
        name: "React Js"
    },
    {
        id: 3,
        image: figma,
        title: "75%",
        name: "Figma"
    },
    {
        id: 4,
        image: taildwind,
        title: "90%",
        name: "Taildwind CSS"
    },
    {
        id: 5,
        image: tableaue,
        title: "70%",
        name: "Tableau"
    },
    {
        id: 6,
        image: airflow,
        title: "70%",
        name: "Apache AirFlow"
    },

]

const Advatage = () => {

     const { isDark } = useThemeStore();
   

  return (
  <div className="pt-10 lg:pt-24 text-center">
  <h2 className="text-4xl md:text-6xl font-medium mb-4 font-brawler">
    My Advantage
  </h2>

  <div className="mt-10 flex flex-wrap justify-center gap-10">
    {data.map((item) => (
      <div className='flex flex-col'>
   
      <div
        key={item.id}
        className={`flex flex-col items-center gap-4  ${isDark ? 'bg-zinc-800/20' : ' bg-slate-300/30'}  p-10 rounded-full`}
      >
        <img
          src={item.image}
          alt={item.title}
          className="w-[100px] h-[100px] filter grayscale hover:grayscale-0 transition-all duration-500 ease-in-out  hover:scale-110 hover:animate-bounce-once"
        />
        <h3 className="text-3xl md:text-4xl font-brawler pt-5">{item.title}</h3>
      </div>
      <div className='pt-5 text-xl'>{item.name}
      </div>
      </div>
    ))}
  </div>
</div>

  )
}

export default Advatage