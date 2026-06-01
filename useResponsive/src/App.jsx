import { useState, useEffect } from "react"

const useResponsive = () => {

  const [deviceType, setDeviceType] = useState(() => {
      console.log('run only once when the component mounts for the very first time')
      return ({
        isMobile: window.innerWidth <= 768,
        isTablet: window.innerWidth >= 768 && window.innerWidth <= 990,
        isDesktop: window.innerWidth > 990
      })
    }
  )

  const handleResize = () => {

    const isMobile = window.innerWidth <= 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth <= 990;
    const isDesktop = window.innerWidth > 990;
    setDeviceType({ isMobile, isTablet, isDesktop });

  }

  const setup = () => {
    window.addEventListener('resize', handleResize)
  }

  const cleanUp = () => {
    window.removeEventListener('resize', handleResize)
  }

  useEffect(() => {
    
    setup()

    return () => cleanUp()
  }, [])

  return deviceType

}

// Without the empty array [], your useEffect runs after every render.
// Inside useEffect, you call handleResize(), which calls setDeviceType, which triggers a re-render.
// After that re-render, useEffect runs again, which calls handleResize again, which triggers another re-render… and so on—an infinite loop!




function App() {

  const { isMobile, isTablet, isDesktop } = useResponsive();

  console.log(isMobile, isTablet, isDesktop);

  return <></>;
}

export default App



