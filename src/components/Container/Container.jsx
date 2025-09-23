import React from 'react'

const Container = ({children}) => {
    return (
        <div class=" mx-auto
        w-full max-w-[393px] px-10 pt-12.5       /* 40px */
        xl:max-w-[1280px] xl:px-20 xl:pt-10      /* 80px при ≥1280px */
        ">
            {children}
        </div>
    )
}

export default Container
