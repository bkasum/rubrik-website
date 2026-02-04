import { Outlet, useLocation } from 'react-router'
import { AppHeader } from './app-header'
import { AppFooter } from './app-footer'

export function AppLayout() {
    const location = useLocation()
    const isFullWidth = location.pathname === '/' || location.pathname === '/404'

    return (
        <div className="min-h-screen flex flex-col w-full ~bg-muted/50">
            <AppHeader />
            <div className={`w-full flex flex-grow flex-col ${isFullWidth ? '' : 'max-w-7xl mx-auto px-4 md:px-8'}`}>
                <div className='flex flex-grow flex-col'>
                    <Outlet />
                </div>
                {!isFullWidth && <AppFooter />}
            </div>
        </div>
    )
}