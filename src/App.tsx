import Slider from './Slider'

// The data for each slide. Add, remove or edit these to change the slider.
const slides = [
  { title: 'Slide 1', text: 'Welcome to the slider!', color: 'bg-indigo-500' },
  { title: 'Slide 2', text: 'Click Next or Prev to move.', color: 'bg-emerald-500' },
  { title: 'Slide 3', text: 'Or click a dot to jump.', color: 'bg-rose-500' },
]

export default function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <Slider slides={slides} />
    </main>
  )
}
