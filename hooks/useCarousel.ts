import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'

interface UseCarouselProps {
  autoplay?: boolean
  autoplayInterval?: number
}

export const useCarousel = ({
  autoplay = true,
  autoplayInterval = 5000,
}: UseCarouselProps = {}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
  })
  const [selectedIndex, setSelectedIndex] = useState(0)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedIndex)
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi, onSelect])

  useEffect(() => {
    if (!autoplay || !emblaApi) return

    const autoplayTimer = setInterval(() => {
      emblaApi.scrollNext()
    }, autoplayInterval)

    return () => clearInterval(autoplayTimer)
  }, [autoplay, emblaApi, autoplayInterval])

  return { emblaRef, emblaApi, selectedIndex }
}
