import { randomRGB } from '../../../utils'

export function Box() {
  return (
    <div
      className="h-16 rounded-sm"
      style={{
        backgroundColor: randomRGB(),
      }}
    />
  )
}
