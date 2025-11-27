import localFont from 'next/font/local'

export const peyda = localFont({
  src: [
    { path: '../../public/font/PeydaWeb-Thin.woff2', weight: '100', style: 'normal' },
    { path: '../../public/font/peydaWeb-extralight.woff2', weight: '200', style: 'normal' },
    { path: '../../public/font/peydaWeb-light.woff2', weight: '300', style: 'normal' },
    { path: '../../public/font/PeydaWeb-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../public/font/PeydaWeb-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../../public/font/PeydaWeb-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../../public/font/PeydaWeb-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../../public/font/PeydaWeb-ExtraBold.woff2', weight: '800', style: 'normal' },
    { path: '../../public/font/PeydaWeb-Black.woff2', weight: '900', style: 'normal' },
  ],
  variable: '--font-peyda',
  display: 'swap',
})
