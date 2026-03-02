export const metadata = {
    title: 'OmniTrace API | Next-Gen Fraud Prevention',
    description: 'Enterprise-grade fraud detection network powered by device fingerprinting and Neo4j graph database.',
}

import './globals.css';

export default function RootLayout({ children }) {
    return (
        <html lang="zh-CN">
            <body>{children}</body>
        </html>
    )
}
