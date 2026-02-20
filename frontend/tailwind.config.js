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
                    50: '#fdfaf6',
                    100: '#f7f0e8',
                    200: '#efdfcc',
                    300: '#dfc4a1',
                    400: '#c69e6d',
                    500: '#3b2a1e', // Requested Deep Brown
                    600: '#322319',
                    700: '#2b1d14',
                    800: '#211610',
                    900: '#1a110c',
                    950: '#0f0a07',
                },
                secondary: {
                    50: '#fcfaf7',
                    100: '#f8f1ea',
                    200: '#eddcc5',
                    300: '#dbba96',
                    400: '#c1966c',
                    500: '#8b5a2b', // Richer Bronze
                    600: '#754a24',
                    700: '#5e3a1d',
                    800: '#4a2d17',
                    900: '#3b2412',
                    950: '#22150a',
                },
                accent: {
                    50: '#f9f6f1',
                    100: '#f1e9db',
                    200: '#e1cdb3',
                    300: '#cbab84',
                    400: '#b08759',
                    500: '#6f4f36', // Darker Sepia
                    600: '#5c412d',
                    700: '#4a3424',
                    800: '#38281b',
                    900: '#2b1f15',
                    950: '#18110b',
                },
                background: '#f4ece1', // Soft Beige
                surface: '#dbc2a4',    // Darkened Surface for contrast
                text: {
                    main: '#3b2a1e',   // High Contrast Deep Brown
                    muted: '#5c402d'   // Legible Muted Brown
                }
            },
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui'],
                display: ['Playfair Display', 'serif'],
                vintage: ['Special Elite', 'cursive'],
            },
            animation: {
                'blob': 'blob 7s infinite',
                'gradient': 'gradient 15s ease infinite',
            },
            keyframes: {
                blob: {
                    '0%': { transform: 'translate(0px, 0px) scale(1)' },
                    '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
                    '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
                    '100%': { transform: 'translate(0px, 0px) scale(1)' },
                },
                gradient: {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                }
            }
        },
    },
    plugins: [],
}
