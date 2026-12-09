import Navbar from './Navbar'

export default function Layout({ children, onglet, onChangerOnglet }) {
  return (
    <>
      <header>
        <h1>Supdeco Académie</h1>
        <Navbar onglet={onglet} onChangerOnglet={onChangerOnglet} />
      </header>
      <main>{children}</main>
    </>
  )
}
