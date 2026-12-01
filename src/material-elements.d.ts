// JSX typings for the Material Web custom elements (React 19 passes props as properties).
import type { DetailedHTMLProps, HTMLAttributes, Ref } from "react"

type MdProps<T = HTMLElement> = DetailedHTMLProps<HTMLAttributes<T>, T> & {
  ref?: Ref<T>
  [prop: string]: unknown
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "md-switch": MdProps
      "md-slider": MdProps
      "md-fab": MdProps
      "md-ripple": MdProps
      "md-focus-ring": MdProps
    }
  }
}
