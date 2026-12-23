import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import PinGate from './PinGate'
import { STORAGE_KEY, isOpenGuide, readUnlocked } from '../../content/guides'

export default function Learn() {
    const { pathname } = useLocation()
    const [unlocked, setUnlocked] = useState(readUnlocked)
    // The library and the open chapters read without the code.
    const slug = pathname.replace(/^\/learn\/?/, '').replace(/\/$/, '')
    const open = slug === '' || isOpenGuide(slug)

    if (!unlocked && !open) {
        return (
            <PinGate
                onUnlock={() => {
                    try {
                        sessionStorage.setItem(STORAGE_KEY, '1')
                    } catch {
                        // The in-memory flag still opens the guides for this view.
                    }
                    setUnlocked(true)
                }}
            />
        )
    }

    return <Outlet />
}
