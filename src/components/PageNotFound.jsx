import React from 'react'
import { Link } from 'react-router-dom'

const PageNotFound = () => {
    return (
        <>
            <div className="min-h-screen w-full bg-linear-to-b from-slate-950 to-slate-900 px-4 py-10 flex items-center justify-center">
                <div className="w-full max-w-lg rounded-2xl border border-slate-800/60 bg-slate-900/60 p-8 shadow-xl backdrop-blur">
                    <div className="flex items-center justify-center gap-3">
                        <span className="text-4xl font-extrabold tracking-wider text-slate-50">404</span>
                        <span className="text-slate-500">|</span>
                        <div className="text-lg font-semibold text-slate-200">Page Not Found</div>
                    </div>

                    <p className="mt-4 text-center text-slate-400">
                        The page you’re looking for doesn’t exist or was moved.
                    </p>

                    <div className="mt-6 flex justify-center">
                        <Link
                            to="/"
                            className="rounded-xl bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-500 active:bg-blue-700 transition-colors"
                        >
                            Go Home
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PageNotFound
