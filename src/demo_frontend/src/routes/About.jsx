import { createFileRoute, redirect } from '@tanstack/react-router'
import { useAuth } from '../context/AuthContext'
import ProtectedRoute from '../components/ProtectedRoute'

export const Route = createFileRoute('/About')({
    component: () => (
        <ProtectedRoute>
            <About />
        </ProtectedRoute>
    ),
})

function About() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 flex items-center justify-center p-8 transition-colors">
            <div className="max-w-3xl w-full bg-white dark:bg-slate-900 shadow-xl rounded-2xl p-10 border border-slate-200 dark:border-slate-800 transition-colors">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-3">
                        About <span className="text-indigo-500">DevBlog</span>
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400">
                        A modern platform for sharing ideas, tutorials, and stories — built with ❤️ by developers, for developers.
                    </p>
                </div>

                {/* Section 1: Mission */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-3">
                        Our Mission
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                        DevBlog is a place to explore tech topics, coding tutorials, and developer insights.
                        Whether you're sharing your latest project or documenting your learning journey,
                        this platform helps your ideas reach the world.
                    </p>
                </section>

                {/* Section 2: Features */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-4">
                        What You Can Do
                    </h2>
                    <ul className="grid sm:grid-cols-2 gap-4">
                        {[
                            { title: '📝 Write & Publish', desc: 'Create blog posts with markdown support and syntax highlighting.' },
                            { title: '💬 Engage', desc: 'Allow readers to comment and interact with your posts.' },
                            { title: '🌙 Theme Switcher', desc: 'Switch seamlessly between light and dark mode with shadcn styling.' },
                            { title: '⚡ Fast & Secure', desc: 'Powered by modern tech stack like React, Rust, and Dfinity ICP.' },
                        ].map((item, i) => (
                            <li
                                key={i}
                                className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors"
                            >
                                <h3 className="font-semibold text-slate-800 dark:text-slate-100">{item.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">{item.desc}</p>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Section 3: Tech Stack */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-4">
                        Tech Stack
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        {['React', 'TanStack Router', 'TailwindCSS', 'shadcn/ui', 'Rust', 'ICP'].map((tech) => (
                            <span
                                key={tech}
                                className="bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full text-sm font-medium"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </section>

                {/* Footer */}
                <div className="text-center border-t border-slate-200 dark:border-slate-800 pt-6">
                    <p className="text-slate-500 dark:text-slate-400 text-sm">
                        © 2025 DevBlog — Built for learning, sharing, and growing together 🚀
                    </p>
                </div>
            </div>
        </div>
    )
}