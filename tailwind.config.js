/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                ubaRed: '#e31b23',
                zenithRed: '#d31111',
            }
        },
    },
    plugins: [],
}