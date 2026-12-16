import 'vuetify/types'

declare module 'vuetify/types' {
  interface VBtnProps {
    onClick?: (event: MouseEvent) => void
  }
}
