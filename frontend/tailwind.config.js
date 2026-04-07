/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#ff9900',
                dark: '#222',
                lightGray: '#fafafa',
            },
            fontFamily: {
                sans: ['Arial', 'Helvetica', 'sans-serif'],
                pacifico: ['"Pacifico"', 'cursive'],
                oswald: ['"Oswald"', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
