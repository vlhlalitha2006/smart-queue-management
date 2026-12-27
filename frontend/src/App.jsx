import { Route, Routes } from 'react-router'
import PublicLayout from './layouts/PublicLayout.jsx'
import Landing from './pages/Landing.jsx'
import ComingSoon from './pages/ComingSoon.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Landing />} />
        <Route path="login" element={<ComingSoon title="Log in" />} />
        <Route path="register" element={<ComingSoon title="Register" />} />
        <Route path="*" element={<ComingSoon title="Page not found" message="Check the address and try again." />} />
      </Route>
    </Routes>
  )
}
