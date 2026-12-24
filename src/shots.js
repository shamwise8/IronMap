// Rendered device pictures and the corners of each screen in them (top left, top right,
// bottom right, bottom left). Made by the Blender script in the project's website source files.
import hero from './assets/devices/hero.webp'
import heroTall from './assets/devices/heroTall.webp'
import watch from './assets/devices/watch.webp'
import left from './assets/devices/left.webp'
import front from './assets/devices/front.webp'
import right from './assets/devices/right.webp'

export const SHOTS = {
  hero: { src: hero, w: 1900, h: 900, phone: [[958.62, 97.06], [1268.25, 91.69], [1257.13, 791.0], [948.22, 775.88]], watch: [[678.22, 576.24], [851.02, 570.36], [867.64, 782.88], [693.08, 793.09]] },
  heroTall: { src: heroTall, w: 780, h: 860, phone: [[384.63, 74.24], [688.19, 68.97], [677.1, 755.27], [374.46, 740.45]], watch: [[128.82, 544.6], [298.27, 538.84], [314.66, 747.31], [143.52, 757.32]] },
  watch: { src: watch, w: 1500, h: 860, watch: [[596.07, 213.4], [899.47, 208.66], [934.21, 596.31], [628.89, 614.18]] },
  left: { src: left, w: 500, h: 860, phone: [[88.78, 75.79], [401.06, 64.76], [401.06, 795.24], [88.78, 784.21]] },
  front: { src: front, w: 500, h: 860, phone: [[83.7, 70.23], [416.3, 70.23], [416.3, 789.77], [83.7, 789.77]] },
  right: { src: right, w: 500, h: 860, phone: [[98.94, 64.76], [411.21, 75.79], [411.21, 784.21], [98.94, 795.24]] },
}
