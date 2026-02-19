/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0f172a',    // Deep Royal Blue
                    light: '#1e293b',
                    dark: '#020617',
                },
                accent: {
                    DEFAULT: '#06b6d4',    // Vibrant Teal/Cyan
                    hover: '#0891b2',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
