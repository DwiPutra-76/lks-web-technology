// Shared design tokens for the Matchday Ticket design system.
// Loaded after the Tailwind CDN script on every page so every page
// shares the same palette / type scale / radii.
tailwind.config = {
  theme: {
    extend: {
      colors: {
        pitch: {
          DEFAULT: '#0B3D2E',
          light: '#145C41',
          50: '#EAF2EE',
        },
        floodlight: '#F5F7F0',
        chalk: '#C9D1C2',
        chalkline: '#E4E8DE',
        amber: {
          DEFAULT: '#F2A63A',
          dark: '#D98F1F',
        },
        ink: '#101410',
        alert: '#D6483F',
        success: '#3E8F5C',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      borderRadius: {
        card: '0.75rem',
      },
      boxShadow: {
        ticket: '0 8px 24px -8px rgba(11, 61, 46, 0.25)',
      },
    },
  },
};
