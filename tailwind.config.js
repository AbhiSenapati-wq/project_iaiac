/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./public/**/*.html",
  ],
  theme: {
    extend: {
      /* ─────────────────────────────────────────
         SNOW + MIDNIGHT PLUM — IAIAC Color System
      ───────────────────────────────────────── */
      colors: {
        /* Primary — Midnight Plum */
        primary: {
          50:  "#F3EFF9",
          100: "#E5D9F4",
          200: "#C9B0E8",
          300: "#A880D8",
          400: "#8050C0",
          500: "#4A1580",   /* DEFAULT */
          600: "#3A1068",
          700: "#2E0C52",
          800: "#22083C",
          900: "#28084A",
          DEFAULT: "#4A1580",
          light:   "#8050C0",
          dark:    "#28084A",
        },

        /* Accent — Warm Gold */
        accent: {
          50:  "#FDF8EC",
          100: "#FAEDCC",
          200: "#F4D98A",
          300: "#ECC04A",
          400: "#E0A830",
          DEFAULT: "#C89030",  /* DEFAULT */
          600: "#A87020",
          700: "#885010",
          800: "#6A3808",
          900: "#4C2404",
          light:   "#E0A830",
          dark:    "#A87020",
        },

        /* Background scale */
        bg: {
          DEFAULT: "#FAFAFA",
          surface: "#F3F0F7",
          muted:   "#E8E0F0",
          subtle:  "#F8F5FC",
          card:    "#FFFFFF",
        },

        /* Text scale */
        text: {
          primary:   "#1E0A30",
          secondary: "#4A3060",
          muted:     "#907890",
          hint:      "#C0A8C8",
          inverse:   "#FAFAFA",
          accent:    "#C89030",
        },

        /* Border scale */
        border: {
          DEFAULT: "rgba(74,21,128,0.12)",
          light:   "rgba(74,21,128,0.07)",
          medium:  "rgba(74,21,128,0.20)",
          strong:  "rgba(74,21,128,0.35)",
        },

        /* Semantic */
        success: {
          bg:   "#EDFAF4",
          text: "#1A6840",
          DEFAULT: "#2D9E5A",
        },
        warning: {
          bg:   "#FDF6E4",
          text: "#7A5210",
          DEFAULT: "#C89030",
        },
        error: {
          bg:   "#FDEDF0",
          text: "#8A1A2A",
          DEFAULT: "#C43050",
        },
        info: {
          bg:   "#EDF2FD",
          text: "#1A3A8A",
          DEFAULT: "#2D5CE8",
        },
      },

      /* ─────────────────────────────────────────
         Typography
      ───────────────────────────────────────── */
      fontFamily: {
        sans:    ["Poppins", "system-ui", "sans-serif"],
        heading: ["Poppins", "system-ui", "sans-serif"],
        body:    ["Inter",   "system-ui", "sans-serif"],
        mono:    ["JetBrains Mono", "Fira Code", "monospace"],
      },

      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "1rem" }],
        xs:    ["0.75rem",  { lineHeight: "1.125rem" }],
        sm:    ["0.875rem", { lineHeight: "1.375rem" }],
        base:  ["1rem",     { lineHeight: "1.625rem" }],
        lg:    ["1.125rem", { lineHeight: "1.75rem" }],
        xl:    ["1.25rem",  { lineHeight: "1.875rem" }],
        "2xl": ["1.5rem",   { lineHeight: "2rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
        "4xl": ["2.25rem",  { lineHeight: "2.625rem" }],
        "5xl": ["3rem",     { lineHeight: "1.15" }],
        "6xl": ["3.75rem",  { lineHeight: "1.1" }],
        "7xl": ["4.5rem",   { lineHeight: "1.05" }],
      },

      /* ─────────────────────────────────────────
         Spacing extras
      ───────────────────────────────────────── */
      spacing: {
        "4.5": "1.125rem",
        "13":  "3.25rem",
        "15":  "3.75rem",
        "18":  "4.5rem",
        "22":  "5.5rem",
        "26":  "6.5rem",
        "30":  "7.5rem",
        "128": "32rem",
        "144": "36rem",
      },

      /* ─────────────────────────────────────────
         Border radius
      ───────────────────────────────────────── */
      borderRadius: {
        "xs":  "0.25rem",
        "sm":  "0.375rem",
        DEFAULT: "0.5rem",
        "md":  "0.625rem",
        "lg":  "0.75rem",
        "xl":  "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
        "pill":"9999px",
      },

      /* ─────────────────────────────────────────
         Box shadows — plum-tinted
      ───────────────────────────────────────── */
      boxShadow: {
        "xs":   "0 1px 2px rgba(74,21,128,0.06)",
        "sm":   "0 2px 6px rgba(74,21,128,0.08)",
        DEFAULT:"0 4px 12px rgba(74,21,128,0.10)",
        "md":   "0 6px 20px rgba(74,21,128,0.12)",
        "lg":   "0 12px 32px rgba(74,21,128,0.14)",
        "xl":   "0 20px 48px rgba(74,21,128,0.16)",
        "2xl":  "0 32px 64px rgba(74,21,128,0.20)",
        "card": "0 4px 24px rgba(74,21,128,0.09)",
        "card-hover": "0 12px 40px rgba(74,21,128,0.16)",
        "glow":       "0 0 24px rgba(74,21,128,0.25)",
        "glow-accent":"0 0 24px rgba(200,144,48,0.30)",
        "inner": "inset 0 2px 6px rgba(74,21,128,0.08)",
        "none":  "none",
      },

      /* ─────────────────────────────────────────
         Gradients
      ───────────────────────────────────────── */
      backgroundImage: {
        "gradient-hero":
          "linear-gradient(135deg, #FAFAFA 0%, #F3F0F7 50%, #E8E0F0 100%)",
        "gradient-plum":
          "linear-gradient(135deg, #4A1580 0%, #28084A 100%)",
        "gradient-accent":
          "linear-gradient(135deg, #C89030 0%, #E0A830 100%)",
        "gradient-card":
          "linear-gradient(160deg, #FFFFFF 0%, #F3F0F7 100%)",
        "gradient-text":
          "linear-gradient(135deg, #4A1580 0%, #8050C0 50%, #C89030 100%)",
        "gradient-section":
          "linear-gradient(180deg, #FAFAFA 0%, #F3F0F7 100%)",
        "dot-pattern":
          "radial-gradient(circle, rgba(74,21,128,0.08) 1px, transparent 1px)",
        "mesh-plum":
          "radial-gradient(at 40% 20%, rgba(74,21,128,0.08) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(200,144,48,0.06) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(74,21,128,0.05) 0px, transparent 50%)",
      },

      backgroundSize: {
        "dot-sm": "20px 20px",
        "dot-md": "28px 28px",
        "dot-lg": "40px 40px",
      },

      /* ─────────────────────────────────────────
         Transitions & Animations
      ───────────────────────────────────────── */
      transitionDuration: {
        "0":   "0ms",
        "150": "150ms",
        "200": "200ms",
        "250": "250ms",
        "300": "300ms",
        "400": "400ms",
        "500": "500ms",
        "700": "700ms",
      },

      transitionTimingFunction: {
        "bounce-in":  "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "smooth":     "cubic-bezier(0.4, 0, 0.2, 1)",
        "in-expo":    "cubic-bezier(0.95, 0.05, 0.795, 0.035)",
        "out-expo":   "cubic-bezier(0.19, 1, 0.22, 1)",
      },

      keyframes: {
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-down": {
          "0%":   { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-in-left": {
          "0%":   { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "slide-in-right": {
          "0%":   { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "scale-in": {
          "0%":   { opacity: "0", transform: "scale(0.92)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-10px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%":      { transform: "translateY(-14px) rotate(2deg)" },
        },
        "pulse-ring": {
          "0%":   { boxShadow: "0 0 0 0 rgba(74,21,128,0.30)" },
          "70%":  { boxShadow: "0 0 0 14px rgba(74,21,128,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(74,21,128,0)" },
        },
        "pulse-accent": {
          "0%":   { boxShadow: "0 0 0 0 rgba(200,144,48,0.35)" },
          "70%":  { boxShadow: "0 0 0 12px rgba(200,144,48,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(200,144,48,0)" },
        },
        "shimmer": {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "spin-slow": {
          "0%":   { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "bounce-in": {
          "0%":   { opacity: "0", transform: "scale(0.3)" },
          "50%":  { opacity: "1", transform: "scale(1.05)" },
          "70%":  { transform: "scale(0.95)" },
          "100%": { transform: "scale(1)" },
        },
        "count-up": {
          "0%":   { opacity: "0", transform: "scale(0.8) translateY(8px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        "typewriter": {
          "from": { width: "0" },
          "to":   { width: "100%" },
        },
        "blink-cursor": {
          "0%, 100%": { borderColor: "transparent" },
          "50%":      { borderColor: "#4A1580" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%":      { backgroundPosition: "100% 50%" },
        },
        "orb-float": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%":      { transform: "translate(20px, -20px) scale(1.05)" },
          "66%":      { transform: "translate(-15px, 10px) scale(0.97)" },
        },
        "draw-line": {
          "0%":   { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        "particle-rise": {
          "0%":   { opacity: "0", transform: "translateY(100vh) scale(0.5)" },
          "8%":   { opacity: "1" },
          "92%":  { opacity: "0.5" },
          "100%": { opacity: "0", transform: "translateY(-12vh) scale(1.3)" },
        },
      },

      animation: {
        "fade-up":       "fade-up 0.6s cubic-bezier(0.4,0,0.2,1) both",
        "fade-up-slow":  "fade-up 0.9s cubic-bezier(0.4,0,0.2,1) both",
        "fade-down":     "fade-down 0.6s cubic-bezier(0.4,0,0.2,1) both",
        "fade-in":       "fade-in 0.5s ease both",
        "slide-in-left": "slide-in-left 0.7s cubic-bezier(0.4,0,0.2,1) both",
        "slide-in-right":"slide-in-right 0.7s cubic-bezier(0.4,0,0.2,1) both",
        "scale-in":      "scale-in 0.5s cubic-bezier(0.34,1.56,0.64,1) both",
        "float":         "float 3s ease-in-out infinite",
        "float-slow":    "float-slow 5s ease-in-out infinite",
        "pulse-ring":    "pulse-ring 2.5s ease-out infinite",
        "pulse-accent":  "pulse-accent 2.5s ease-out infinite",
        "shimmer":       "shimmer 2.5s linear infinite",
        "spin-slow":     "spin-slow 8s linear infinite",
        "bounce-in":     "bounce-in 0.7s cubic-bezier(0.34,1.56,0.64,1) both",
        "count-up":      "count-up 0.6s cubic-bezier(0.34,1.56,0.64,1) both",
        "gradient-shift":"gradient-shift 4s ease infinite",
        "orb-float":     "orb-float 8s ease-in-out infinite",
        "draw-line":     "draw-line 1.5s ease both",
        "particle-rise": "particle-rise 3s linear infinite",
      },

      /* ─────────────────────────────────────────
         Screen breakpoints
      ───────────────────────────────────────── */
      screens: {
        "xs":  "375px",
        "sm":  "640px",
        "md":  "768px",
        "lg":  "1024px",
        "xl":  "1280px",
        "2xl": "1440px",
        "3xl": "1920px",
      },

      /* ─────────────────────────────────────────
         Z-index scale
      ───────────────────────────────────────── */
      zIndex: {
        "0":    "0",
        "10":   "10",
        "20":   "20",
        "30":   "30",
        "40":   "40",
        "50":   "50",
        "nav":  "100",
        "modal":"200",
        "toast":"300",
      },
    },
  },
  plugins: [],
};