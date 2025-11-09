import { useEffect, useState } from 'react'

const backgroundImages = [
  'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1920&h=1080&fit=crop', // Pizza
  'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1920&h=1080&fit=crop', // Tacos
  'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=1920&h=1080&fit=crop', // Pizza closeup
  'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=1920&h=1080&fit=crop', // Tacos spread
  'https://images.unsplash.com/photo-1593504049359-74330189a345?w=1920&h=1080&fit=crop', // Pizza table
]

function AnimatedBackground() {
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % backgroundImages.length)
    }, 5000) // Change image every 5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Animated floating shapes */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-100 via-red-50 to-yellow-100">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
      </div>
      
      {/* Background images slideshow */}
      <div className="absolute inset-0">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-2000 ${
              index === currentImage ? 'opacity-20' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url(${image})`,
              transitionDuration: '2000ms'
            }}
          />
        ))}
      </div>

      {/* Pattern overlay */}
      <div className="absolute inset-0 bg-pattern opacity-5"></div>
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white/60"></div>
    </div>
  )
}

export default AnimatedBackground
