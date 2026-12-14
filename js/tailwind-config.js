tailwind.config = {
    theme: {
        extend: {
            colors: {
                navy: {
                    DEFAULT: '#070D19',
                    deep: '#04060B',
                    charcoal: '#11151E',
                    slate: '#161D2C'
                },
                parchment: {
                    DEFAULT: '#F5F2EB',
                    light: '#FAF8F3',
                    muted: '#E6E0D3',
                    dark: '#D4CCBC'
                },
                espresso: {
                    DEFAULT: '#0B1220',
                    soft: '#141C2E',
                    muted: '#B8C0CC',
                    light: '#8E98AA'
                },
                brass: {
                    DEFAULT: '#D4AF37',
                    light: '#E7C868',
                    pale: 'rgba(212, 175, 55, 0.14)',
                    dark: '#9E7E1E'
                }
            },
            fontFamily: {
                serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
                sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
            },
            boxShadow: {
                'luxury': '0 25px 60px -15px rgba(2, 4, 10, 0.55)',
                'luxury-lg': '0 35px 80px -20px rgba(2, 4, 10, 0.72)',
                'brass-glow': '0 12px 35px -8px rgba(212, 175, 55, 0.4)',
                'brass-sm': '0 4px 15px -2px rgba(212, 175, 55, 0.25)'
            }
        }
    }
};
