import styles from './styles'
import ReactPDF from '@react-pdf/renderer'

const compose = (classes: string): ReactPDF.Styles => {
  const css: ReactPDF.Styles = {
    //@ts-ignore
    '@import': 'url(https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,100..900;1,100..900&display=swap)',
  }

  const classesArray: string[] = classes.replace(/\s+/g, ' ').split(' ')

  classesArray.forEach((className) => {
    if (typeof styles[className] !== undefined) {
      Object.assign(css, styles[className])
    }
  })

  return css
}

export default compose
