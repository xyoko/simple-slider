import { useRef, useState, type KeyboardEvent } from 'react'


type Slide = {
  title: string
  text: string
  color: string
}


type SliderProps = {
  slides: Slide[]
}

export default function Slider({ slides }: SliderProps) {
  // 3. Remember which slide is showing (starts at 0 = the first slide)
  const [index, setIndex] = useState(0)

  // ref talk to the real <dialog> element to open/close it
  const dialogRef = useRef<HTMLDialogElement>(null)

  function prev() {
    setIndex((i) => (i === 0 ? slides.length - 1 : i - 1))
  }

  function next() {
    setIndex((i) => (i === slides.length - 1 ? 0 : i + 1))
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'ArrowLeft') prev()
    else if (event.key === 'ArrowRight') next()
    else if (event.key === 'Escape') dialogRef.current?.close()
  }

  const slide = slides[index]

  return (
    <>
      <button
        onClick={() => dialogRef.current?.showModal()}
        className="rounded-lg bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-500"
      >
        Open slider
      </button>

      {/* All attributes go INSIDE the < ... > of the tag */}
      <dialog
        ref={dialogRef}
        aria-label="Slider"
        onKeyDown={handleKeyDown}
        className="m-auto w-full max-w-xl rounded-2xl bg-white p-6 backdrop:bg-black/60"
      >
        {/* Close button (Esc also closes a dialog) */}
        <button
          onClick={() => dialogRef.current?.close()}
          aria-label="Close"
          className="mb-4 ml-auto block text-2xl text-gray-500 hover:text-gray-800"
        >
          ✕
        </button>

        {/* The current slide */}
        <div
          className={`${slide.color} flex h-64 flex-col items-center justify-center rounded-2xl p-8 text-center text-white shadow-lg transition-colors duration-300`}
        >
          <h2 className="text-3xl font-bold">{slide.title}</h2>
          <p className="mt-2 text-lg opacity-90">{slide.text}</p>
        </div>

        {/* Controls: previous button, dots, next button */}
        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={prev}
            className="rounded-lg bg-gray-800 px-4 py-2 text-white hover:bg-gray-700"
          >
            ← Prev
          </button>

          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-3 w-3 rounded-full ${
                  i === index ? 'bg-gray-800' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="rounded-lg bg-gray-800 px-4 py-2 text-white hover:bg-gray-700"
          >
            Next →
          </button>
        </div>
      </dialog>
    </>
  )
}
