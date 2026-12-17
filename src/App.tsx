import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ButtonPage from './pages/ButtonPage'
import ConsolidatedNavigation from './components/ConsolidatedNavigation/ConsolidatedNavigation'
import CategoryPage from './pages/CategoryPage'
import Home from './pages/Home'
import SiteNav from './components/SiteNav'
import SubBrandNavigation from './components/SubBrandNavigation/SubBrandNavigation'
import SubBrandNavigation7 from './components/SubBrandNavigation7/SubBrandNavigation7'
import SubBrandNavigation8A from './components/SubBrandNavigation8A/SubBrandNavigation8A'
import SubBrandNavigation8B from './components/SubBrandNavigation8B/SubBrandNavigation8B'
import SubBrandNavigation9 from './components/SubBrandNavigation9/SubBrandNavigation9'
import SubBrandNavigation10 from './components/SubBrandNavigation10/SubBrandNavigation10'
import SubBrandNavigation11 from './components/SubBrandNavigation11/SubBrandNavigation11'
import SubBrandNavigation12 from './components/SubBrandNavigation12/SubBrandNavigation12'
import SubBrandNavigation13 from './components/SubBrandNavigation13/SubBrandNavigation13'
import FooterPrototype from './components/FooterPrototypes/FooterPrototype'
import PricingCards from './components/PricingCards/PricingCards'

function App() {
  return (
    <>
    <SiteNav />
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="button" element={<ButtonPage />} />
        <Route path="prototypes/:id" element={<CategoryPage />} />
      </Route>
      <Route path="prototypes/sub-brand-navigation" element={<SubBrandNavigation />} />
      <Route path="prototypes/sub-brand-navigation/*" element={<Navigate to="/prototypes/sub-brand-navigation" replace />} />
      <Route path="prototypes/consolidated-navigation-7" element={<SubBrandNavigation7 />} />
      <Route path="prototypes/consolidated-navigation-7/*" element={<Navigate to="/prototypes/consolidated-navigation-7" replace />} />
      <Route path="prototypes/consolidated-navigation-8a" element={<SubBrandNavigation8A />} />
      <Route path="prototypes/consolidated-navigation-8a/*" element={<Navigate to="/prototypes/consolidated-navigation-8a" replace />} />
      <Route path="prototypes/consolidated-navigation-8b" element={<SubBrandNavigation8B />} />
      <Route path="prototypes/consolidated-navigation-8b/*" element={<Navigate to="/prototypes/consolidated-navigation-8b" replace />} />
      <Route path="prototypes/consolidated-navigation-9" element={<SubBrandNavigation9 />} />
      <Route path="prototypes/consolidated-navigation-9/*" element={<Navigate to="/prototypes/consolidated-navigation-9" replace />} />
      <Route path="prototypes/consolidated-navigation-10" element={<SubBrandNavigation10 />} />
      <Route path="prototypes/consolidated-navigation-10/*" element={<Navigate to="/prototypes/consolidated-navigation-10" replace />} />
      <Route path="prototypes/consolidated-navigation-11" element={<SubBrandNavigation11 />} />
      <Route path="prototypes/consolidated-navigation-11/*" element={<Navigate to="/prototypes/consolidated-navigation-11" replace />} />
      <Route path="prototypes/consolidated-navigation-12" element={<SubBrandNavigation12 />} />
      <Route path="prototypes/consolidated-navigation-12/*" element={<Navigate to="/prototypes/consolidated-navigation-12" replace />} />
      <Route path="prototypes/consolidated-navigation-13" element={<SubBrandNavigation13 />} />
      <Route path="prototypes/consolidated-navigation-13/*" element={<Navigate to="/prototypes/consolidated-navigation-13" replace />} />
      <Route path="prototypes/pricing-1" element={<PricingCards colorway={2} />} />
      <Route path="prototypes/pricing-2" element={<PricingCards colorway={1} />} />
      <Route path="prototypes/pricing-3" element={<PricingCards colorway={3} />} />
      <Route path="prototypes/footer-1" element={<FooterPrototype variant={1} />} />
      <Route path="prototypes/footer-2" element={<FooterPrototype variant={2} />} />
      <Route path="prototypes/footer-3" element={<Navigate to="/prototypes/footer-2" replace />} />
      <Route path="prototypes/footer-4" element={<Navigate to="/prototypes/footer-1" replace />} />
      <Route
        path="prototypes/consolidated-navigation-1"
        element={<ConsolidatedNavigation version={1} />}
      />
      <Route
        path="prototypes/consolidated-navigation-2"
        element={<ConsolidatedNavigation version={2} />}
      />
      <Route
        path="prototypes/consolidated-navigation-3"
        element={<ConsolidatedNavigation version={3} />}
      />
      <Route
        path="prototypes/consolidated-navigation-4"
        element={<ConsolidatedNavigation version={4} />}
      />
      <Route
        path="prototypes/consolidated-navigation-5"
        element={<ConsolidatedNavigation version={5} />}
      />
    </Routes>
    </>
  )
}

export default App
