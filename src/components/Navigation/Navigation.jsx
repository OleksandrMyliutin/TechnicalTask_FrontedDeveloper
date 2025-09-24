import React from 'react'
import LanguageSelect from '../LanguageSelect/LanguageSelect'

const Navigation = () => {
  return (
    <>
      <nav aria-label="Main navigation" className="flex items-center gap-x-[57px] text-white text-[16px] font-medium">
        <ul className="flex items-center gap-x-[25px]">
          <li><a href="">Структура</a></li>
          <li><a href="">Про мене</a></li>
          <li><a href="">Плюси</a></li>
          <li><a href="">Відгуки</a></li>
          <li><a href="">FAQ</a></li>
        </ul>
        <div>
          <LanguageSelect/>
        </div>

      </nav>
    </>
  )
}

export default Navigation
