import React from 'react'

type AnimatedTextProps = {
  text: string
  startChar?: number
  endChar?: number
}

const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  startChar = 0,
  endChar
}) => {
  const words = text.split(' ')
  const totalChars = text.replace(/\s+/g, '').length
  const endIndex = endChar !== undefined ? endChar : totalChars

  let runningIndex = 0

  return (
    <p className='mb-16 text-3xl font-light leading-snug'>
      {words.map((word, wordIdx) => {
        const chars = Array.from(word).map((char, charIdx) => {
          const currentIndex = runningIndex++
          const shouldAnimate =
            currentIndex >= startChar && currentIndex < endIndex

          return (
            <span
              key={charIdx}
              className={
                shouldAnimate ? 'animated-char inline-block' : 'inline-block'
              }
              style={
                shouldAnimate
                  ? { animationDelay: `${(currentIndex - startChar) * 30}ms` }
                  : undefined
              }
            >
              {char}
            </span>
          )
        })

        return (
          <React.Fragment key={wordIdx}>
            <span className='inline-block whitespace-nowrap'>{chars}</span>
            {wordIdx < words.length - 1 ? ' ' : null}
          </React.Fragment>
        )
      })}
    </p>
  )
}

export default AnimatedText
