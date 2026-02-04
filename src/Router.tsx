import { Routes, Route } from 'react-router-dom'
import { AppLayout } from './components/app-layout'
import NotMatch from './pages/NotMatch'
import Sample from './pages/Sample'
import Tokens from './pages/Tokens'
import Components from './pages/Components'
import HeroPreview from './pages/HeroPreview'

export default function Router() {
    return (
        <Routes>
            <Route element={<AppLayout />}>
                <Route path="" element={<Sample />} />
                <Route path="tokens" element={<Tokens />} />
                <Route path="components" element={<Components />} />
                <Route path="hero" element={<HeroPreview />} />
                <Route path="*" element={<NotMatch />} />
            </Route>
        </Routes>
    )
}
