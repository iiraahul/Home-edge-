(() => {
  "use strict";

  const STORAGE_KEY = "nocturne_tab_state_v1";
  const WEATHER_CACHE_KEY = "nocturne_tab_weather_v1";

  const BG_PRESETS = [
    {
      id: "obsidian",
      label: "Obsidian",
      css: "radial-gradient(circle at 20% 20%, rgba(56, 72, 106, 0.34), transparent 52%), radial-gradient(circle at 82% 76%, rgba(44, 52, 82, 0.28), transparent 50%), linear-gradient(160deg, #0b0d12 0%, #07080c 100%)"
    },
    {
      id: "midnight",
      label: "Midnight",
      css: "radial-gradient(circle at 75% 15%, rgba(67, 56, 202, 0.24), transparent 48%), radial-gradient(circle at 18% 85%, rgba(14, 116, 144, 0.18), transparent 52%), linear-gradient(180deg, #090c18 0%, #06070d 100%)"
    },
    {
      id: "forest",
      label: "Pine",
      css: "radial-gradient(circle at 25% 18%, rgba(16, 185, 129, 0.15), transparent 50%), radial-gradient(circle at 80% 80%, rgba(20, 83, 45, 0.25), transparent 50%), linear-gradient(160deg, #07100e 0%, #050908 100%)"
    },
    {
      id: "dusk",
      label: "Dusk",
      css: "radial-gradient(circle at 78% 22%, rgba(244, 114, 182, 0.14), transparent 48%), radial-gradient(circle at 22% 78%, rgba(124, 58, 237, 0.16), transparent 52%), linear-gradient(160deg, #100b14 0%, #08070b 100%)"
    },
    {
      id: "graphite",
      label: "Graphite",
      css: "radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.08), transparent 45%), linear-gradient(180deg, #14161b 0%, #0b0c10 100%)"
    },
    {
      id: "pitch",
      label: "Pitch",
      css: "linear-gradient(180deg, #000000 0%, #050507 100%)"
    }
  ];

  const ACCENTS = [
    { id: "ice", color: "#93c5fd", soft: "rgba(147, 197, 253, 0.16)" },
    { id: "indigo", color: "#a5b4fc", soft: "rgba(165, 180, 252, 0.17)" },
    { id: "emerald", color: "#6ee7b7", soft: "rgba(110, 231, 183, 0.15)" },
    { id: "amber", color: "#fcd34d", soft: "rgba(252, 211, 77, 0.15)" },
    { id: "rose", color: "#fda4af", soft: "rgba(253, 164, 175, 0.15)" },
    { id: "white", color: "#f3f4f6", soft: "rgba(243, 244, 246, 0.14)" }
  ];

  const CLOCK_FONTS = {
    modern: {
      family: '"Inter", "Segoe UI Variable", "Segoe UI", system-ui, -apple-system, sans-serif',
      weight: "300",
      tracking: "-0.04em"
    },
    minimal: {
      family: '"Segoe UI Variable Display", "Segoe UI Light", "Helvetica Neue", Arial, sans-serif',
      weight: "200",
      tracking: "-0.03em"
    },
    geometric: {
      family: '"Century Gothic", "Avenir Next", "Trebuchet MS", "Segoe UI", sans-serif',
      weight: "400",
      tracking: "0.02em"
    },
    serif: {
      family: '"Georgia", "Palatino Linotype", "Book Antiqua", serif',
      weight: "400",
      tracking: "-0.02em"
    },
    classic: {
      family: '"Cambria", "Constantia", "Times New Roman", serif',
      weight: "400",
      tracking: "0em"
    },
    mono: {
      family: '"Cascadia Code", "JetBrains Mono", "Consolas", ui-monospace, monospace',
      weight: "300",
      tracking: "-0.03em"
    },
    bold: {
      family: '"Segoe UI Variable Display", "Bahnschrift", "Segoe UI", sans-serif',
      weight: "600",
      tracking: "-0.03em"
    }
  };

  const CLOCK_STYLES = [
    {
      id: "digital",
      name: "Digital",
      preview: `<span style="font-weight:300;letter-spacing:-0.03em">09:41</span>`
    },
    {
      id: "analog-classic",
      name: "Analog Classic",
      preview: `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="rgba(20,24,34,0.75)" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.3"/><line x1="20" y1="6" x2="20" y2="9" stroke="currentColor" stroke-width="1.5"/><line x1="20" y1="31" x2="20" y2="34" stroke="currentColor" stroke-width="1.5"/><line x1="6" y1="20" x2="9" y2="20" stroke="currentColor" stroke-width="1.5"/><line x1="31" y1="20" x2="34" y2="20" stroke="currentColor" stroke-width="1.5"/><line x1="20" y1="20" x2="14" y2="14" stroke="#fff" stroke-width="2" stroke-linecap="round"/><line x1="20" y1="20" x2="27" y2="12" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/><line x1="20" y1="22" x2="26" y2="28" stroke="var(--accent)" stroke-width="1" stroke-linecap="round"/><circle cx="20" cy="20" r="1.8" fill="var(--accent)"/></svg>`
    },
    {
      id: "analog-roman",
      name: "Analog Roman",
      preview: `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="rgba(12,14,20,0.85)" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.2"/><circle cx="20" cy="20" r="14.2" fill="none" stroke="currentColor" stroke-opacity="0.2" stroke-width="0.7"/><text x="20" y="9.5" text-anchor="middle" font-size="5" font-family="Georgia,serif" fill="currentColor">XII</text><text x="30.5" y="21.5" text-anchor="middle" font-size="5" font-family="Georgia,serif" fill="currentColor">III</text><text x="20" y="32.5" text-anchor="middle" font-size="5" font-family="Georgia,serif" fill="currentColor">VI</text><text x="9.5" y="21.5" text-anchor="middle" font-size="5" font-family="Georgia,serif" fill="currentColor">IX</text><line x1="20" y1="20" x2="15" y2="15" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><line x1="20" y1="20" x2="26" y2="14" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/><circle cx="20" cy="20" r="1.6" fill="var(--accent)"/></svg>`
    },
    {
      id: "analog-numbers",
      name: "Analog Dial",
      preview: `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="rgba(22,26,38,0.8)" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2"/><text x="20" y="9.5" text-anchor="middle" font-size="5.5" font-weight="600" fill="currentColor">12</text><text x="31" y="21.8" text-anchor="middle" font-size="5.5" font-weight="600" fill="currentColor">3</text><text x="20" y="33" text-anchor="middle" font-size="5.5" font-weight="600" fill="currentColor">6</text><text x="9" y="21.8" text-anchor="middle" font-size="5.5" font-weight="600" fill="currentColor">9</text><line x1="20" y1="20" x2="14" y2="23" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/><line x1="20" y1="20" x2="20" y2="10.5" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/><circle cx="20" cy="20" r="1.8" fill="var(--accent)"/></svg>`
    },
    {
      id: "analog-minimal",
      name: "Analog Minimal",
      preview: `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16.5" fill="rgba(12,14,20,0.45)" stroke="currentColor" stroke-opacity="0.18" stroke-width="1"/><line x1="20" y1="5.5" x2="20" y2="8.5" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round"/><line x1="20" y1="20" x2="27" y2="13" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><line x1="20" y1="20" x2="13" y2="17" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/><circle cx="20" cy="20" r="1.4" fill="var(--accent)"/></svg>`
    },
    {
      id: "flip",
      name: "Flip Clock",
      preview: `<span style="display:inline-flex;gap:3px;font-size:12px;font-weight:700"><span style="padding:4px 5px;border-radius:4px;background:rgba(255,255,255,0.12);border-bottom:1px solid rgba(0,0,0,0.5)">09</span><span style="padding:4px 5px;border-radius:4px;background:rgba(255,255,255,0.12);border-bottom:1px solid rgba(0,0,0,0.5)">41</span></span>`
    },
    {
      id: "stacked",
      name: "Stacked",
      preview: `<span style="display:flex;flex-direction:column;line-height:0.9;font-size:13px"><strong style="color:#fff">09</strong><span style="color:var(--accent);font-weight:300">41</span></span>`
    },
    {
      id: "ring",
      name: "Progress Ring",
      preview: `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="rgba(16,18,26,0.6)" stroke="rgba(255,255,255,0.14)" stroke-width="2.5"/><path d="M20 5 A15 15 0 1 1 7 27" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/><text x="20" y="22.5" text-anchor="middle" font-size="8.5" font-weight="500" fill="#fff">9:41</text></svg>`
    },
    {
      id: "word",
      name: "Word Clock",
      preview: `<span style="font-size:10px;line-height:1.15;font-weight:300;text-align:center">quarter<br><strong style="color:var(--accent);font-weight:600">past nine</strong></span>`
    },
    {
      id: "neon",
      name: "Glow Digital",
      preview: `<span style="font-weight:400;color:#fff;text-shadow:0 0 10px var(--accent)">09:41</span>`
    }
  ];

  // Brand icon library: official, full-colour app logos (sourced from Iconify's
  // logos / simple-icons / fa6-brands / mdi / cib / arcticons collections).
  // Keys are hostnames; NAME_LOGO_MAP below points app names/aliases at these keys.
  // Brand icon library: official, full-colour app logos (sourced from Iconify's
  // logos / simple-icons / fa6-brands / mdi / cib / arcticons collections).
  // Keys are hostnames; NAME_LOGO_MAP below points app names/aliases at these keys.
  // Brand icon library: official, full-colour app logos (sourced from Iconify's
  // logos / simple-icons / fa6-brands / mdi / cib / arcticons collections).
  // Keys are hostnames; NAME_LOGO_MAP below points app names/aliases at these keys.
  // Brand icon library: official, full-colour app logos (sourced from Iconify's
  // logos / simple-icons / fa6-brands / mdi / cib / arcticons collections).
  // Keys are hostnames; NAME_LOGO_MAP below points app names/aliases at these keys.
  // Brand icon library: official, full-colour app logos (sourced from Iconify's
  // logos / simple-icons / fa6-brands / mdi / cib / arcticons collections).
  // Keys are hostnames; NAME_LOGO_MAP below points app names/aliases at these keys.
  // Brand icon library: official, full-colour app logos (sourced from Iconify's
  // logos / simple-icons / fa6-brands / mdi / cib / arcticons collections).
  // Keys are hostnames; NAME_LOGO_MAP below points app names/aliases at these keys.
  const KNOWN_LOGOS = {
    "youtube.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 180"><path fill="red" d="M250.346 28.075A32.18 32.18 0 0 0 227.69 5.418C207.824 0 127.87 0 127.87 0S47.912.164 28.046 5.582A32.18 32.18 0 0 0 5.39 28.24c-6.009 35.298-8.34 89.084.165 122.97a32.18 32.18 0 0 0 22.656 22.657c19.866 5.418 99.822 5.418 99.822 5.418s79.955 0 99.82-5.418a32.18 32.18 0 0 0 22.657-22.657c6.338-35.348 8.291-89.1-.164-123.134"/><path fill="#fff" d="m102.421 128.06l66.328-38.418l-66.328-38.418z"/></svg>`,
    "github.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 250"><path fill="#ffffff" d="M128.001 0C57.317 0 0 57.307 0 128.001c0 56.554 36.676 104.535 87.535 121.46c6.397 1.185 8.746-2.777 8.746-6.158c0-3.052-.12-13.135-.174-23.83c-35.61 7.742-43.124-15.103-43.124-15.103c-5.823-14.795-14.213-18.73-14.213-18.73c-11.613-7.944.876-7.78.876-7.78c12.853.902 19.621 13.19 19.621 13.19c11.417 19.568 29.945 13.911 37.249 10.64c1.149-8.272 4.466-13.92 8.127-17.116c-28.431-3.236-58.318-14.212-58.318-63.258c0-13.975 5-25.394 13.188-34.358c-1.329-3.224-5.71-16.242 1.24-33.874c0 0 10.749-3.44 35.21 13.121c10.21-2.836 21.16-4.258 32.038-4.307c10.878.049 21.837 1.47 32.066 4.307c24.431-16.56 35.165-13.12 35.165-13.12c6.967 17.63 2.584 30.65 1.255 33.873c8.207 8.964 13.173 20.383 13.173 34.358c0 49.163-29.944 59.988-58.447 63.157c4.591 3.972 8.682 11.762 8.682 23.704c0 17.126-.148 30.91-.148 35.126c0 3.407 2.304 7.398 8.792 6.14C219.37 232.5 256 184.537 256 128.002C256 57.307 198.691 0 128.001 0m-80.06 182.34c-.282.636-1.283.827-2.194.39c-.929-.417-1.45-1.284-1.15-1.922c.276-.655 1.279-.838 2.205-.399c.93.418 1.46 1.293 1.139 1.931m6.296 5.618c-.61.566-1.804.303-2.614-.591c-.837-.892-.994-2.086-.375-2.66c.63-.566 1.787-.301 2.626.591c.838.903 1 2.088.363 2.66m4.32 7.188c-.785.545-2.067.034-2.86-1.104c-.784-1.138-.784-2.503.017-3.05c.795-.547 2.058-.055 2.861 1.075c.782 1.157.782 2.522-.019 3.08m7.304 8.325c-.701.774-2.196.566-3.29-.49c-1.119-1.032-1.43-2.496-.726-3.27c.71-.776 2.213-.558 3.315.49c1.11 1.03 1.45 2.505.701 3.27m9.442 2.81c-.31 1.003-1.75 1.459-3.199 1.033c-1.448-.439-2.395-1.613-2.103-2.626c.301-1.01 1.747-1.484 3.207-1.028c1.446.436 2.396 1.602 2.095 2.622m10.744 1.193c.036 1.055-1.193 1.93-2.715 1.95c-1.53.034-2.769-.82-2.786-1.86c0-1.065 1.202-1.932 2.733-1.958c1.522-.03 2.768.818 2.768 1.868m10.555-.405c.182 1.03-.875 2.088-2.387 2.37c-1.485.271-2.861-.365-3.05-1.386c-.184-1.056.893-2.114 2.376-2.387c1.514-.263 2.868.356 3.061 1.403"/></svg>`,
    "mail.google.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 204"><defs><linearGradient id="eh-mailgooglecom-SVGHzDbHcwG" x1="165" x2="165" y1="44" y2="166" gradientUnits="userSpaceOnUse"><stop stop-color="#60d673"/><stop offset=".17" stop-color="#42c868"/><stop offset=".39" stop-color="#0ebc5f"/><stop offset=".62" stop-color="#00a9bb"/><stop offset=".86" stop-color="#3c90ff"/><stop offset="1" stop-color="#3186ff"/></linearGradient><linearGradient id="eh-mailgooglecom-SVG41ATXboZ" x1="8" x2="184" y1="46.13" y2="46.13" gradientUnits="userSpaceOnUse"><stop offset=".08" stop-color="#ff63a0"/><stop offset=".3" stop-color="#fc413d"/><stop offset=".5" stop-color="#fc413d"/><stop offset=".65" stop-color="#fc413d"/><stop offset=".72" stop-color="#fc5c30"/><stop offset=".86" stop-color="#feb10c"/><stop offset=".91" stop-color="#fec700"/><stop offset=".96" stop-color="#ffdb0f"/></linearGradient></defs><path fill="url(#eh-mailgooglecom-SVGHzDbHcwG)" d="M146 44h38v110c0 6.627-5.373 12-12 12h-20a6 6 0 0 1-6-6z" transform="translate(-11.636 -37.818)scale(1.45454)"/><path fill="#fc413d" d="M55.273 26.182H0v160c0 9.638 7.816 17.454 17.455 17.454h29.09a8.727 8.727 0 0 0 8.728-8.728z"/><path fill="url(#eh-mailgooglecom-SVG41ATXboZ)" d="M39.226 30.456c-8.033-6.752-20.018-5.714-26.77 2.319c-6.752 8.032-5.714 20.017 2.319 26.77l76.078 63.949a8 8 0 0 0 10.295 0l76.078-63.95c8.032-6.752 9.07-18.737 2.318-26.77c-6.752-8.032-18.737-9.07-26.769-2.318L96 78.18z" transform="translate(-11.636 -37.818)scale(1.45454)"/></svg>`,
    "gmail.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 204"><defs><linearGradient id="eh-gmailcom-SVGHzDbHcwG" x1="165" x2="165" y1="44" y2="166" gradientUnits="userSpaceOnUse"><stop stop-color="#60d673"/><stop offset=".17" stop-color="#42c868"/><stop offset=".39" stop-color="#0ebc5f"/><stop offset=".62" stop-color="#00a9bb"/><stop offset=".86" stop-color="#3c90ff"/><stop offset="1" stop-color="#3186ff"/></linearGradient><linearGradient id="eh-gmailcom-SVG41ATXboZ" x1="8" x2="184" y1="46.13" y2="46.13" gradientUnits="userSpaceOnUse"><stop offset=".08" stop-color="#ff63a0"/><stop offset=".3" stop-color="#fc413d"/><stop offset=".5" stop-color="#fc413d"/><stop offset=".65" stop-color="#fc413d"/><stop offset=".72" stop-color="#fc5c30"/><stop offset=".86" stop-color="#feb10c"/><stop offset=".91" stop-color="#fec700"/><stop offset=".96" stop-color="#ffdb0f"/></linearGradient></defs><path fill="url(#eh-gmailcom-SVGHzDbHcwG)" d="M146 44h38v110c0 6.627-5.373 12-12 12h-20a6 6 0 0 1-6-6z" transform="translate(-11.636 -37.818)scale(1.45454)"/><path fill="#fc413d" d="M55.273 26.182H0v160c0 9.638 7.816 17.454 17.455 17.454h29.09a8.727 8.727 0 0 0 8.728-8.728z"/><path fill="url(#eh-gmailcom-SVG41ATXboZ)" d="M39.226 30.456c-8.033-6.752-20.018-5.714-26.77 2.319c-6.752 8.032-5.714 20.017 2.319 26.77l76.078 63.949a8 8 0 0 0 10.295 0l76.078-63.95c8.032-6.752 9.07-18.737 2.318-26.77c-6.752-8.032-18.737-9.07-26.769-2.318L96 78.18z" transform="translate(-11.636 -37.818)scale(1.45454)"/></svg>`,
    "reddit.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><circle cx="128" cy="128" r="128" fill="#ff4500"/><path fill="#fff" d="M213.15 129.22c0-10.376-8.391-18.617-18.617-18.617a18.74 18.74 0 0 0-12.97 5.189c-12.818-9.157-30.368-15.107-49.9-15.87l8.544-39.981l27.773 5.95c.307 7.02 6.104 12.667 13.278 12.667c7.324 0 13.275-5.95 13.275-13.278c0-7.324-5.95-13.275-13.275-13.275c-5.188 0-9.768 3.052-11.904 7.478l-30.976-6.562c-.916-.154-1.832 0-2.443.458c-.763.458-1.22 1.22-1.371 2.136l-9.464 44.558c-19.837.612-37.692 6.562-50.662 15.872a18.74 18.74 0 0 0-12.971-5.188c-10.377 0-18.617 8.391-18.617 18.617c0 7.629 4.577 14.037 10.988 16.939a33.6 33.6 0 0 0-.458 5.646c0 28.686 33.42 52.036 74.621 52.036c41.202 0 74.622-23.196 74.622-52.036a35 35 0 0 0-.458-5.646c6.408-2.902 10.985-9.464 10.985-17.093M85.272 142.495c0-7.324 5.95-13.275 13.278-13.275c7.324 0 13.275 5.95 13.275 13.275s-5.95 13.278-13.275 13.278c-7.327.15-13.278-5.953-13.278-13.278m74.317 35.251c-9.156 9.157-26.553 9.768-31.588 9.768c-5.188 0-22.584-.765-31.59-9.768c-1.371-1.373-1.371-3.51 0-4.883c1.374-1.371 3.51-1.371 4.884 0c5.8 5.8 18.008 7.782 26.706 7.782s21.058-1.983 26.704-7.782c1.374-1.371 3.51-1.371 4.884 0c1.22 1.373 1.22 3.51 0 4.883m-2.443-21.822c-7.325 0-13.275-5.95-13.275-13.275s5.95-13.275 13.275-13.275c7.327 0 13.277 5.95 13.277 13.275c0 7.17-5.95 13.275-13.277 13.275"/></svg>`,
    "chatgpt.com": `<svg fill="#ffffff" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 260"><path d="M239.184 106.203a64.72 64.72 0 0 0-5.576-53.103C219.452 28.459 191 15.784 163.213 21.74A65.586 65.586 0 0 0 52.096 45.22a64.72 64.72 0 0 0-43.23 31.36c-14.31 24.602-11.061 55.634 8.033 76.74a64.67 64.67 0 0 0 5.525 53.102c14.174 24.65 42.644 37.324 70.446 31.36a64.72 64.72 0 0 0 48.754 21.744c28.481.025 53.714-18.361 62.414-45.481a64.77 64.77 0 0 0 43.229-31.36c14.137-24.558 10.875-55.423-8.083-76.483m-97.56 136.338a48.4 48.4 0 0 1-31.105-11.255l1.535-.87l51.67-29.825a8.6 8.6 0 0 0 4.247-7.367v-72.85l21.845 12.636c.218.111.37.32.409.563v60.367c-.056 26.818-21.783 48.545-48.601 48.601M37.158 197.93a48.35 48.35 0 0 1-5.781-32.589l1.534.921l51.722 29.826a8.34 8.34 0 0 0 8.441 0l63.181-36.425v25.221a.87.87 0 0 1-.358.665l-52.335 30.184c-23.257 13.398-52.97 5.431-66.404-17.803M23.549 85.38a48.5 48.5 0 0 1 25.58-21.333v61.39a8.29 8.29 0 0 0 4.195 7.316l62.874 36.272l-21.845 12.636a.82.82 0 0 1-.767 0L41.353 151.53c-23.211-13.454-31.171-43.144-17.804-66.405zm179.466 41.695l-63.08-36.63L161.73 77.86a.82.82 0 0 1 .768 0l52.233 30.184a48.6 48.6 0 0 1-7.316 87.635v-61.391a8.54 8.54 0 0 0-4.4-7.213m21.742-32.69l-1.535-.922l-51.619-30.081a8.39 8.39 0 0 0-8.492 0L99.98 99.808V74.587a.72.72 0 0 1 .307-.665l52.233-30.133a48.652 48.652 0 0 1 72.236 50.391zM88.061 139.097l-21.845-12.585a.87.87 0 0 1-.41-.614V65.685a48.652 48.652 0 0 1 79.757-37.346l-1.535.87l-51.67 29.825a8.6 8.6 0 0 0-4.246 7.367zm11.868-25.58L128.067 97.3l28.188 16.218v32.434l-28.086 16.218l-28.188-16.218z"/></svg>`,
    "openai.com": `<svg fill="#ffffff" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 260"><path d="M239.184 106.203a64.72 64.72 0 0 0-5.576-53.103C219.452 28.459 191 15.784 163.213 21.74A65.586 65.586 0 0 0 52.096 45.22a64.72 64.72 0 0 0-43.23 31.36c-14.31 24.602-11.061 55.634 8.033 76.74a64.67 64.67 0 0 0 5.525 53.102c14.174 24.65 42.644 37.324 70.446 31.36a64.72 64.72 0 0 0 48.754 21.744c28.481.025 53.714-18.361 62.414-45.481a64.77 64.77 0 0 0 43.229-31.36c14.137-24.558 10.875-55.423-8.083-76.483m-97.56 136.338a48.4 48.4 0 0 1-31.105-11.255l1.535-.87l51.67-29.825a8.6 8.6 0 0 0 4.247-7.367v-72.85l21.845 12.636c.218.111.37.32.409.563v60.367c-.056 26.818-21.783 48.545-48.601 48.601M37.158 197.93a48.35 48.35 0 0 1-5.781-32.589l1.534.921l51.722 29.826a8.34 8.34 0 0 0 8.441 0l63.181-36.425v25.221a.87.87 0 0 1-.358.665l-52.335 30.184c-23.257 13.398-52.97 5.431-66.404-17.803M23.549 85.38a48.5 48.5 0 0 1 25.58-21.333v61.39a8.29 8.29 0 0 0 4.195 7.316l62.874 36.272l-21.845 12.636a.82.82 0 0 1-.767 0L41.353 151.53c-23.211-13.454-31.171-43.144-17.804-66.405zm179.466 41.695l-63.08-36.63L161.73 77.86a.82.82 0 0 1 .768 0l52.233 30.184a48.6 48.6 0 0 1-7.316 87.635v-61.391a8.54 8.54 0 0 0-4.4-7.213m21.742-32.69l-1.535-.922l-51.619-30.081a8.39 8.39 0 0 0-8.492 0L99.98 99.808V74.587a.72.72 0 0 1 .307-.665l52.233-30.133a48.652 48.652 0 0 1 72.236 50.391zM88.061 139.097l-21.845-12.585a.87.87 0 0 1-.41-.614V65.685a48.652 48.652 0 0 1 79.757-37.346l-1.535.87l-51.67 29.825a8.6 8.6 0 0 0-4.246 7.367zm11.868-25.58L128.067 97.3l28.188 16.218v32.434l-28.086 16.218l-28.188-16.218z"/></svg>`,
    "calendar.google.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 275"><defs><linearGradient id="eh-calendargooglecom-SVGAUTqNcwQ" x1="83" x2="83" y1="76" gradientUnits="userSpaceOnUse"><stop stop-color="#4fa0ff"/><stop offset="1" stop-color="#3186ff"/></linearGradient><linearGradient id="eh-calendargooglecom-SVGMJemac7b" x1="89.06" x2="89.06" y1="21.75" y2="96.39" gradientUnits="userSpaceOnUse"><stop stop-color="#a9a8ff"/><stop offset=".8" stop-color="#3c90ff"/></linearGradient><filter id="eh-calendargooglecom-SVGGQyK4bRj" width="152" height="112" x="20" y="-4" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_37330_7673" stdDeviation="6"/></filter></defs><mask id="eh-calendargooglecom-SVGcTVVObIw" width="154" height="152" x="19" y="20" maskUnits="userSpaceOnUse" style="mask-type:alpha"><path fill="#3c90ff" d="M19.867 49.392C17.818 33.82 29.94 20 45.645 20h100.71c15.706 0 27.827 13.82 25.778 29.392L166 96l6.133 46.608C174.182 158.18 162.061 172 146.355 172H45.645c-15.706 0-27.827-13.82-25.778-29.392L26 96z"/></mask><mask id="eh-calendargooglecom-SVGBwV4Xb4k" width="154" height="152" x="19" y="20" maskUnits="userSpaceOnUse" style="mask-type:alpha"><path fill="#3186ff" d="M19.867 49.392C17.818 33.82 29.94 20 45.645 20h100.71c15.706 0 27.827 13.82 25.778 29.392L166 96l6.133 46.608C174.182 158.18 162.061 172 146.355 172H45.645c-15.706 0-27.827-13.82-25.778-29.392L26 96z"/></mask><path fill="#bbe2ff" d="M20.824 48.078c0-26.641 21.596-48.239 48.238-48.239h117.917c26.641 0 48.238 21.598 48.238 48.239v50.918c0 26.641-21.597 48.239-48.238 48.239H69.062c-26.642 0-48.238-21.598-48.238-48.239z"/><path fill="#3c90ff" d="M.502 69.169c-3.432-26.082 16.871-49.23 43.177-49.23h168.683c26.306 0 46.609 23.148 43.178 49.23l-10.273 78.066l10.273 78.066c3.431 26.082-16.872 49.23-43.178 49.23H43.679c-26.307 0-46.609-23.148-43.177-49.23l10.272-78.066z"/><g mask="url(#eh-calendargooglecom-SVGcTVVObIw)" transform="translate(-32.775 -13.56)scale(1.67495)"><path fill="url(#eh-calendargooglecom-SVGAUTqNcwQ)" d="M0 0h166v76H0z" transform="matrix(1 0 0 -1 13 172)"/></g><g mask="url(#eh-calendargooglecom-SVGBwV4Xb4k)" transform="translate(-32.775 -13.56)scale(1.67495)"><path fill="url(#eh-calendargooglecom-SVGMJemac7b)" d="M32 27.2C32 16.596 40.596 8 51.2 8h89.6c10.604 0 19.2 8.596 19.2 19.2V96H32z" filter="url(#eh-calendargooglecom-SVGGQyK4bRj)"/></g><path fill="#fff" d="M93.438 209.77q-10.521 0-18.051-3.421q-7.528-3.422-12.746-9.153q-5.133-5.82-7.273-11.379q-2.137-5.558-1.711-6.758a3.47 3.47 0 0 1 1.711-1.882l9.497-3.765q1.196-.598 2.395-.17q1.196.34 2.822 3.935q1.714 3.592 4.79 7.613a24 24 0 0 0 7.529 6.245q4.368 2.226 10.779 2.225q10.351 0 16.426-5.99q6.16-5.986 6.16-15.226q0-10.01-6.503-15.4q-6.5-5.476-17.195-5.476h-8.981a3.17 3.17 0 0 1-2.225-.853q-.853-.94-.855-2.139v-9.153q0-1.284.854-2.14a3.06 3.06 0 0 1 2.226-.94h7.783q9.583 0 15.4-5.22q5.817-5.218 5.816-13.517q.002-8.21-5.218-13.258t-14.371-5.049q-5.135.001-8.898 1.712a19.3 19.3 0 0 0-6.502 4.791a38.3 38.3 0 0 0-4.705 6.33q-1.964 3.252-3.165 3.593q-1.195.256-2.31-.426l-8.983-4.364q-1.11-.599-1.454-1.882q-.342-1.284 2.055-5.989q2.48-4.788 7.526-9.752a35.2 35.2 0 0 1 11.807-7.7q6.758-2.74 15.741-2.738q16.681.001 26.434 8.81q9.752 8.73 9.753 23.099q0 9.926-4.79 17.196q-4.706 7.27-13.347 10.268v.341q10.438 3.08 16.425 11.291c4.05 5.421 6.075 11.891 6.074 19.419q0 16.17-11.293 26.522q-11.29 10.35-29.429 10.35zm85.841-1.967q-1.452 0-2.567-1.112a3.78 3.78 0 0 1-1.026-2.652v-95.131l-19.249 13.859q-1.026.77-2.396.514a3.3 3.3 0 0 1-2.052-1.283l-5.561-7.871a3.32 3.32 0 0 1-.6-2.397q.258-1.365 1.369-2.136l34.133-24.382q.43-.343.942-.514q.515-.256 1.197-.256h7.188q1.455.001 2.31 1.027q.941.94.941 2.396v116.174q0 1.542-1.112 2.652a3.35 3.35 0 0 1-2.568 1.112z"/></svg>`,
    "google.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 262"><path fill="#4285f4" d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622l38.755 30.023l2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"/><path fill="#34a853" d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055c-34.523 0-63.824-22.773-74.269-54.25l-1.531.13l-40.298 31.187l-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"/><path fill="#fbbc05" d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82c0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602z"/><path fill="#eb4335" d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0C79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"/></svg>`,
    "drive.google.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 238"><defs><linearGradient id="eh-drivegooglecom-SVGjzk6ueva" x1="86.924%" x2="7.63%" y1="94.294%" y2="45.952%"><stop offset="9%" stop-color="#ffe921"/><stop offset="100%" stop-color="#fec700"/></linearGradient><linearGradient id="eh-drivegooglecom-SVGb0f7AcFJ" x1="99.538%" x2="23.437%" y1="93.901%" y2="54.033%"><stop offset="15%" stop-color="#a9a8ff"/><stop offset="33%" stop-color="#6d97ff"/><stop offset="48%" stop-color="#3186ff"/></linearGradient><linearGradient id="eh-drivegooglecom-SVGxMwz6dYk" x1="87.128%" x2="-.639%" y1="51.518%" y2="93.078%"><stop offset="55%" stop-color="#0ebc5f"/><stop offset="85%" stop-color="#78c9ff"/></linearGradient><path id="eh-drivegooglecom-SVGAiIt3btS" d="M77.303 29.27c22.531-39.026 78.863-39.027 101.394 0l69.373 120.158c22.531 39.027-5.633 87.81-50.698 87.81H58.628c-45.065 0-73.23-48.783-50.698-87.81z"/></defs><mask id="eh-drivegooglecom-SVG6FLXsceq" fill="#fff"><use href="#eh-drivegooglecom-SVGAiIt3btS"/></mask><g mask="url(#eh-drivegooglecom-SVG6FLXsceq)"><path fill="url(#eh-drivegooglecom-SVGjzk6ueva)" d="M341.719 295.937H200.166l-29.293-50.735l70.777-122.589z" transform="translate(-42.87 -58.67)"/><path fill="url(#eh-drivegooglecom-SVGb0f7AcFJ)" d="m0 295.916l100.069-173.325v.003l-29.282 50.723h58.57l70.783 122.596l-200.138.001z" transform="translate(-42.87 -58.67)"/><path fill="url(#eh-drivegooglecom-SVGxMwz6dYk)" d="m170.881 0l70.781 122.6l-29.286 50.726H70.812z" transform="translate(-42.87 -58.67)"/></g></svg>`,
    "docs.google.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M14.727 6.727H14V0H4.91c-.905 0-1.637.732-1.637 1.636v20.728c0 .904.732 1.636 1.636 1.636h14.182c.904 0 1.636-.732 1.636-1.636V6.727zm-.545 10.455H7.09v-1.364h7.09v1.364zm2.727-3.273H7.091v-1.364h9.818zm0-3.273H7.091V9.273h9.818zM14.727 6h6l-6-6z"/></svg>`,
    "x.com": `<svg fill="#ffffff" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 251 256"><path d="M149.079 108.399L242.33 0h-22.098l-80.97 94.12L74.59 0H0l97.796 142.328L0 256h22.1l85.507-99.395L175.905 256h74.59L149.073 108.399zM118.81 143.58l-9.909-14.172l-78.84-112.773h33.943l63.625 91.011l9.909 14.173l82.705 118.3H186.3l-67.49-96.533z"/></svg>`,
    "twitter.com": `<svg fill="#ffffff" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 251 256"><path d="M149.079 108.399L242.33 0h-22.098l-80.97 94.12L74.59 0H0l97.796 142.328L0 256h22.1l85.507-99.395L175.905 256h74.59L149.073 108.399zM118.81 143.58l-9.909-14.172l-78.84-112.773h33.943l63.625 91.011l9.909 14.173l82.705 118.3H186.3l-67.49-96.533z"/></svg>`,
    "notion.so": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 268"><path fill="#fff" d="M16.092 11.538L164.09.608c18.179-1.56 22.85-.508 34.28 7.801l47.243 33.282C253.406 47.414 256 48.975 256 55.207v182.527c0 11.439-4.155 18.205-18.696 19.24L65.44 267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826 213.814C2.586 205.487 0 199.254 0 191.97V29.726c0-9.352 4.155-17.153 16.092-18.188"/><path d="M164.09.608L16.092 11.538C4.155 12.573 0 20.374 0 29.726v162.245c0 7.284 2.585 13.516 8.826 21.843l34.789 45.237c5.715 7.284 10.912 8.844 21.825 8.327l171.864-10.404c14.532-1.035 18.696-7.801 18.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37 8.409C186.94.1 182.27-.952 164.09.608M69.327 52.22c-14.033.945-17.216 1.159-25.186-5.323L23.876 30.778c-2.06-2.086-1.026-4.69 4.163-5.207l142.274-10.395c11.947-1.043 18.17 3.12 22.842 6.758l24.401 17.68c1.043.525 3.638 3.637.517 3.637L71.146 52.095zm-16.36 183.954V81.222c0-6.767 2.077-9.887 8.3-10.413L230.02 60.93c5.724-.517 8.31 3.12 8.31 9.879v153.917c0 6.767-1.044 12.49-10.387 13.008l-161.487 9.361c-9.343.517-13.489-2.594-13.489-10.921M212.377 89.53c1.034 4.681 0 9.362-4.681 9.897l-7.783 1.542v114.404c-6.758 3.637-12.981 5.715-18.18 5.715c-8.308 0-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1 3.646s0 9.362-12.989 9.362l-35.814 2.077c-1.043-2.086 0-7.284 3.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68 1.55-11.439 8.826-11.965l38.426-2.585l52.958 81.113v-71.76l-13.498-1.552c-1.043-5.733 3.111-9.896 8.3-10.404z"/></svg>`,
    "instagram.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><g fill="none"><rect width="256" height="256" fill="url(#eh-instagramcom-SVGKdMMobCR)" rx="60"/><rect width="256" height="256" fill="url(#eh-instagramcom-SVGqYUiQbXV)" rx="60"/><path fill="#fff" d="M128.009 28c-27.158 0-30.567.119-41.233.604c-10.646.488-17.913 2.173-24.271 4.646c-6.578 2.554-12.157 5.971-17.715 11.531c-5.563 5.559-8.98 11.138-11.542 17.713c-2.48 6.36-4.167 13.63-4.646 24.271c-.477 10.667-.602 14.077-.602 41.236s.12 30.557.604 41.223c.49 10.646 2.175 17.913 4.646 24.271c2.556 6.578 5.973 12.157 11.533 17.715c5.557 5.563 11.136 8.988 17.709 11.542c6.363 2.473 13.631 4.158 24.275 4.646c10.667.485 14.073.604 41.23.604c27.161 0 30.559-.119 41.225-.604c10.646-.488 17.921-2.173 24.284-4.646c6.575-2.554 12.146-5.979 17.702-11.542c5.563-5.558 8.979-11.137 11.542-17.712c2.458-6.361 4.146-13.63 4.646-24.272c.479-10.666.604-14.066.604-41.225s-.125-30.567-.604-41.234c-.5-10.646-2.188-17.912-4.646-24.27c-2.563-6.578-5.979-12.157-11.542-17.716c-5.562-5.562-11.125-8.979-17.708-11.53c-6.375-2.474-13.646-4.16-24.292-4.647c-10.667-.485-14.063-.604-41.23-.604zm-8.971 18.021c2.663-.004 5.634 0 8.971 0c26.701 0 29.865.096 40.409.575c9.75.446 15.042 2.075 18.567 3.444c4.667 1.812 7.994 3.979 11.492 7.48c3.5 3.5 5.666 6.833 7.483 11.5c1.369 3.52 3 8.812 3.444 18.562c.479 10.542.583 13.708.583 40.396s-.104 29.855-.583 40.396c-.446 9.75-2.075 15.042-3.444 18.563c-1.812 4.667-3.983 7.99-7.483 11.488c-3.5 3.5-6.823 5.666-11.492 7.479c-3.521 1.375-8.817 3-18.567 3.446c-10.542.479-13.708.583-40.409.583c-26.702 0-29.867-.104-40.408-.583c-9.75-.45-15.042-2.079-18.57-3.448c-4.666-1.813-8-3.979-11.5-7.479s-5.666-6.825-7.483-11.494c-1.369-3.521-3-8.813-3.444-18.563c-.479-10.542-.575-13.708-.575-40.413s.096-29.854.575-40.396c.446-9.75 2.075-15.042 3.444-18.567c1.813-4.667 3.983-8 7.484-11.5s6.833-5.667 11.5-7.483c3.525-1.375 8.819-3 18.569-3.448c9.225-.417 12.8-.542 31.437-.563zm62.351 16.604c-6.625 0-12 5.37-12 11.996c0 6.625 5.375 12 12 12s12-5.375 12-12s-5.375-12-12-12zm-53.38 14.021c-28.36 0-51.354 22.994-51.354 51.355s22.994 51.344 51.354 51.344c28.361 0 51.347-22.983 51.347-51.344c0-28.36-22.988-51.355-51.349-51.355zm0 18.021c18.409 0 33.334 14.923 33.334 33.334c0 18.409-14.925 33.334-33.334 33.334s-33.333-14.925-33.333-33.334c0-18.411 14.923-33.334 33.333-33.334"/><defs><radialGradient id="eh-instagramcom-SVGKdMMobCR" cx="0" cy="0" r="1" gradientTransform="matrix(0 -253.715 235.975 0 68 275.717)" gradientUnits="userSpaceOnUse"><stop stop-color="#fd5"/><stop offset=".1" stop-color="#fd5"/><stop offset=".5" stop-color="#ff543e"/><stop offset="1" stop-color="#c837ab"/></radialGradient><radialGradient id="eh-instagramcom-SVGqYUiQbXV" cx="0" cy="0" r="1" gradientTransform="rotate(78.68 -32.69 -16.937)scale(113.412 467.488)" gradientUnits="userSpaceOnUse"><stop stop-color="#3771c8"/><stop offset=".128" stop-color="#3771c8"/><stop offset="1" stop-color="#60f" stop-opacity="0"/></radialGradient></defs></g></svg>`,
    "linkedin.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path fill="#0a66c2" d="M218.123 218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4c-19.756 0-22.779 15.434-22.779 31.369v60.43h-37.93V95.967h36.413v16.694h.51a39.91 39.91 0 0 1 35.928-19.733c38.445 0 45.533 25.288 45.533 58.186zM56.955 79.27c-12.157.002-22.014-9.852-22.016-22.009s9.851-22.014 22.008-22.016c12.157-.003 22.014 9.851 22.016 22.008A22.013 22.013 0 0 1 56.955 79.27m18.966 138.858H37.95V95.967h37.97zM237.033.018H18.89C8.58-.098.125 8.161-.001 18.471v219.053c.122 10.315 8.576 18.582 18.89 18.474h218.144c10.336.128 18.823-8.139 18.966-18.474V18.454c-.147-10.33-8.635-18.588-18.966-18.453"/></svg>`,
    "facebook.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path fill="#1877f2" d="M256 128C256 57.308 198.692 0 128 0S0 57.308 0 128c0 63.888 46.808 116.843 108 126.445V165H75.5v-37H108V99.8c0-32.08 19.11-49.8 48.348-49.8C170.352 50 185 52.5 185 52.5V84h-16.14C152.959 84 148 93.867 148 103.99V128h35.5l-5.675 37H148v89.445c61.192-9.602 108-62.556 108-126.445"/><path fill="#fff" d="m177.825 165l5.675-37H148v-24.01C148 93.866 152.959 84 168.86 84H185V52.5S170.352 50 156.347 50C127.11 50 108 67.72 108 99.8V128H75.5v37H108v89.445A129 129 0 0 0 128 256a129 129 0 0 0 20-1.555V165z"/></svg>`,
    "whatsapp.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 258"><defs><linearGradient id="eh-whatsappcom-SVGK3KZq49U" x1="50%" x2="50%" y1="100%" y2="0%"><stop offset="0%" stop-color="#1faf38"/><stop offset="100%" stop-color="#60d669"/></linearGradient><linearGradient id="eh-whatsappcom-SVGefMkoEOd" x1="50%" x2="50%" y1="100%" y2="0%"><stop offset="0%" stop-color="#f9f9f9"/><stop offset="100%" stop-color="#fff"/></linearGradient></defs><path fill="url(#eh-whatsappcom-SVGK3KZq49U)" d="M5.463 127.456c-.006 21.677 5.658 42.843 16.428 61.499L4.433 252.697l65.232-17.104a123 123 0 0 0 58.8 14.97h.054c67.815 0 123.018-55.183 123.047-123.01c.013-32.867-12.775-63.773-36.009-87.025c-23.23-23.25-54.125-36.061-87.043-36.076c-67.823 0-123.022 55.18-123.05 123.004"/><path fill="url(#eh-whatsappcom-SVGefMkoEOd)" d="M1.07 127.416c-.007 22.457 5.86 44.38 17.014 63.704L0 257.147l67.571-17.717c18.618 10.151 39.58 15.503 60.91 15.511h.055c70.248 0 127.434-57.168 127.464-127.423c.012-34.048-13.236-66.065-37.3-90.15C194.633 13.286 162.633.014 128.536 0C58.276 0 1.099 57.16 1.071 127.416m40.24 60.376l-2.523-4.005c-10.606-16.864-16.204-36.352-16.196-56.363C22.614 69.029 70.138 21.52 128.576 21.52c28.3.012 54.896 11.044 74.9 31.06c20.003 20.018 31.01 46.628 31.003 74.93c-.026 58.395-47.551 105.91-105.943 105.91h-.042c-19.013-.01-37.66-5.116-53.922-14.765l-3.87-2.295l-40.098 10.513z"/><path fill="#fff" d="M96.678 74.148c-2.386-5.303-4.897-5.41-7.166-5.503c-1.858-.08-3.982-.074-6.104-.074c-2.124 0-5.575.799-8.492 3.984c-2.92 3.188-11.148 10.892-11.148 26.561s11.413 30.813 13.004 32.94c1.593 2.123 22.033 35.307 54.405 48.073c26.904 10.609 32.379 8.499 38.218 7.967c5.84-.53 18.844-7.702 21.497-15.139c2.655-7.436 2.655-13.81 1.859-15.142c-.796-1.327-2.92-2.124-6.105-3.716s-18.844-9.298-21.763-10.361c-2.92-1.062-5.043-1.592-7.167 1.597c-2.124 3.184-8.223 10.356-10.082 12.48c-1.857 2.129-3.716 2.394-6.9.801c-3.187-1.598-13.444-4.957-25.613-15.806c-9.468-8.442-15.86-18.867-17.718-22.056c-1.858-3.184-.199-4.91 1.398-6.497c1.431-1.427 3.186-3.719 4.78-5.578c1.588-1.86 2.118-3.187 3.18-5.311c1.063-2.126.531-3.986-.264-5.579c-.798-1.593-6.987-17.343-9.819-23.64"/></svg>`,
    "web.whatsapp.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 258"><defs><linearGradient id="eh-webwhatsappcom-SVGK3KZq49U" x1="50%" x2="50%" y1="100%" y2="0%"><stop offset="0%" stop-color="#1faf38"/><stop offset="100%" stop-color="#60d669"/></linearGradient><linearGradient id="eh-webwhatsappcom-SVGefMkoEOd" x1="50%" x2="50%" y1="100%" y2="0%"><stop offset="0%" stop-color="#f9f9f9"/><stop offset="100%" stop-color="#fff"/></linearGradient></defs><path fill="url(#eh-webwhatsappcom-SVGK3KZq49U)" d="M5.463 127.456c-.006 21.677 5.658 42.843 16.428 61.499L4.433 252.697l65.232-17.104a123 123 0 0 0 58.8 14.97h.054c67.815 0 123.018-55.183 123.047-123.01c.013-32.867-12.775-63.773-36.009-87.025c-23.23-23.25-54.125-36.061-87.043-36.076c-67.823 0-123.022 55.18-123.05 123.004"/><path fill="url(#eh-webwhatsappcom-SVGefMkoEOd)" d="M1.07 127.416c-.007 22.457 5.86 44.38 17.014 63.704L0 257.147l67.571-17.717c18.618 10.151 39.58 15.503 60.91 15.511h.055c70.248 0 127.434-57.168 127.464-127.423c.012-34.048-13.236-66.065-37.3-90.15C194.633 13.286 162.633.014 128.536 0C58.276 0 1.099 57.16 1.071 127.416m40.24 60.376l-2.523-4.005c-10.606-16.864-16.204-36.352-16.196-56.363C22.614 69.029 70.138 21.52 128.576 21.52c28.3.012 54.896 11.044 74.9 31.06c20.003 20.018 31.01 46.628 31.003 74.93c-.026 58.395-47.551 105.91-105.943 105.91h-.042c-19.013-.01-37.66-5.116-53.922-14.765l-3.87-2.295l-40.098 10.513z"/><path fill="#fff" d="M96.678 74.148c-2.386-5.303-4.897-5.41-7.166-5.503c-1.858-.08-3.982-.074-6.104-.074c-2.124 0-5.575.799-8.492 3.984c-2.92 3.188-11.148 10.892-11.148 26.561s11.413 30.813 13.004 32.94c1.593 2.123 22.033 35.307 54.405 48.073c26.904 10.609 32.379 8.499 38.218 7.967c5.84-.53 18.844-7.702 21.497-15.139c2.655-7.436 2.655-13.81 1.859-15.142c-.796-1.327-2.92-2.124-6.105-3.716s-18.844-9.298-21.763-10.361c-2.92-1.062-5.043-1.592-7.167 1.597c-2.124 3.184-8.223 10.356-10.082 12.48c-1.857 2.129-3.716 2.394-6.9.801c-3.187-1.598-13.444-4.957-25.613-15.806c-9.468-8.442-15.86-18.867-17.718-22.056c-1.858-3.184-.199-4.91 1.398-6.497c1.431-1.427 3.186-3.719 4.78-5.578c1.588-1.86 2.118-3.187 3.18-5.311c1.063-2.126.531-3.986-.264-5.579c-.798-1.593-6.987-17.343-9.819-23.64"/></svg>`,
    "spotify.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path fill="#1ed760" d="M128 0C57.308 0 0 57.309 0 128c0 70.696 57.309 128 128 128c70.697 0 128-57.304 128-128C256 57.314 198.697.007 127.998.007zm58.699 184.614c-2.293 3.76-7.215 4.952-10.975 2.644c-30.053-18.357-67.885-22.515-112.44-12.335a7.98 7.98 0 0 1-9.552-6.007a7.97 7.97 0 0 1 6-9.553c48.76-11.14 90.583-6.344 124.323 14.276c3.76 2.308 4.952 7.215 2.644 10.975m15.667-34.853c-2.89 4.695-9.034 6.178-13.726 3.289c-34.406-21.148-86.853-27.273-127.548-14.92c-5.278 1.594-10.852-1.38-12.454-6.649c-1.59-5.278 1.386-10.842 6.655-12.446c46.485-14.106 104.275-7.273 143.787 17.007c4.692 2.89 6.175 9.034 3.286 13.72zm1.345-36.293C162.457 88.964 94.394 86.71 55.007 98.666c-6.325 1.918-13.014-1.653-14.93-7.978c-1.917-6.328 1.65-13.012 7.98-14.935C93.27 62.027 168.434 64.68 215.929 92.876c5.702 3.376 7.566 10.724 4.188 16.405c-3.362 5.69-10.73 7.565-16.4 4.187z"/></svg>`,
    "netflix.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><defs><path id="eh-netflixcom-SVG8fYEGcDn" fill="#b1060f" stroke="#000" d="m141.676 41.275l-.067 38.361l-.068 38.361l-3.156-8.905l-.006-.017l-4.078 85.402c4.01 11.324 6.158 17.369 6.182 17.393c.031.032 2.317.17 5.078.307c8.366.415 18.734 1.304 26.599 2.282c1.821.226 3.388.342 3.483.257c.094-.084.145-39.143.114-86.797l-.058-86.644zm-61.538-.115v86.732c0 47.703.047 86.779.104 86.836s3.011-.222 6.565-.62c3.553-.398 8.465-.893 10.914-1.1c3.756-.317 14.97-1.038 16.268-1.046c.378-.002.402-1.95.457-36.735l.058-36.734l2.713 7.677l.96 2.713l4.077-85.381l-1.401-3.96a32066 32066 0 0 0-6.283-17.754l-.225-.628z"/><path id="eh-netflixcom-SVGk3mpMeLQ" fill="url(#eh-netflixcom-SVG4ILQC65E)" d="M80.138 41.16v48.685l34.296 90.976c.004-2.085.008-3.211.012-5.594l.058-36.734l2.713 7.677c15.104 42.738 23.218 65.652 23.266 65.7c.031.032 2.317.17 5.078.307c8.366.415 18.734 1.304 26.599 2.282c1.821.226 3.388.342 3.483.257c.064-.058.107-19.21.118-46.227l-34.136-98.14l-.016 9.287l-.068 38.361l-3.156-8.905c-3.084-8.701-5.143-14.52-17.532-49.55a32066 32066 0 0 0-6.283-17.754l-.225-.628z"/><path id="eh-netflixcom-SVGVthXec6c" fill="#e50914" d="m80.139 41.16l34.365 97.377v-.044l2.713 7.677c15.104 42.738 23.218 65.652 23.266 65.7c.031.032 2.317.17 5.078.307c8.366.415 18.734 1.304 26.599 2.282c1.812.225 3.37.34 3.48.258l-34.1-96.737v.017l-3.156-8.905c-3.084-8.701-5.143-14.52-17.532-49.55c-3.332-9.42-6.159-17.408-6.283-17.754l-.225-.628z"/><radialGradient id="eh-netflixcom-SVG4ILQC65E" cx="48.34%" cy="49.419%" r="70.438%" fx="48.34%" fy="49.419%" gradientTransform="matrix(1 0 0 .55088 0 .222)"><stop offset="0%"/><stop offset="100%" stop-opacity="0"/></radialGradient></defs><path d="M0 0h255.904v255.904H0z"/><use href="#eh-netflixcom-SVG8fYEGcDn" stroke-width="2.956"/><use href="#eh-netflixcom-SVGk3mpMeLQ"/><use href="#eh-netflixcom-SVGVthXec6c"/><use href="#eh-netflixcom-SVG8fYEGcDn" stroke-width="2.956"/><use href="#eh-netflixcom-SVGk3mpMeLQ"/><use href="#eh-netflixcom-SVGVthXec6c"/></svg>`,
    "discord.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 199"><path fill="#5865f2" d="M216.856 16.597A208.5 208.5 0 0 0 164.042 0c-2.275 4.113-4.933 9.645-6.766 14.046q-29.538-4.442-58.533 0c-1.832-4.4-4.55-9.933-6.846-14.046a207.8 207.8 0 0 0-52.855 16.638C5.618 67.147-3.443 116.4 1.087 164.956c22.169 16.555 43.653 26.612 64.775 33.193A161 161 0 0 0 79.735 175.3a136.4 136.4 0 0 1-21.846-10.632a109 109 0 0 0 5.356-4.237c42.122 19.702 87.89 19.702 129.51 0a132 132 0 0 0 5.355 4.237a136 136 0 0 1-21.886 10.653c4.006 8.02 8.638 15.67 13.873 22.848c21.142-6.58 42.646-16.637 64.815-33.213c5.316-56.288-9.08-105.09-38.056-148.36M85.474 135.095c-12.645 0-23.015-11.805-23.015-26.18s10.149-26.2 23.015-26.2s23.236 11.804 23.015 26.2c.02 14.375-10.148 26.18-23.015 26.18m85.051 0c-12.645 0-23.014-11.805-23.014-26.18s10.148-26.2 23.014-26.2c12.867 0 23.236 11.804 23.015 26.2c0 14.375-10.148 26.18-23.015 26.18"/></svg>`,
    "twitch.tv": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 268"><path fill="#5a3e85" d="M17.458 0L0 46.556v186.201h63.983v34.934h34.931l34.898-34.934h52.36L256 162.954V0zm23.259 23.263H232.73v128.029l-40.739 40.741H128L93.113 226.92v-34.886H40.717zm64.008 116.405H128V69.844h-23.275zm63.997 0h23.27V69.844h-23.27z"/></svg>`,
    "figma.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 384"><path fill="#0acf83" d="M64 384c35.328 0 64-28.672 64-64v-64H64c-35.328 0-64 28.672-64 64s28.672 64 64 64"/><path fill="#a259ff" d="M0 192c0-35.328 28.672-64 64-64h64v128H64c-35.328 0-64-28.672-64-64"/><path fill="#f24e1e" d="M0 64C0 28.672 28.672 0 64 0h64v128H64C28.672 128 0 99.328 0 64"/><path fill="#ff7262" d="M128 0h64c35.328 0 64 28.672 64 64s-28.672 64-64 64h-64z"/><path fill="#1abcfe" d="M256 192c0 35.328-28.672 64-64 64s-64-28.672-64-64s28.672-64 64-64s64 28.672 64 64"/></svg>`,
    "slack.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path fill="#e01e5a" d="M53.841 161.32c0 14.832-11.987 26.82-26.819 26.82S.203 176.152.203 161.32c0-14.831 11.987-26.818 26.82-26.818H53.84zm13.41 0c0-14.831 11.987-26.818 26.819-26.818s26.819 11.987 26.819 26.819v67.047c0 14.832-11.987 26.82-26.82 26.82c-14.83 0-26.818-11.988-26.818-26.82z"/><path fill="#36c5f0" d="M94.07 53.638c-14.832 0-26.82-11.987-26.82-26.819S79.239 0 94.07 0s26.819 11.987 26.819 26.819v26.82zm0 13.613c14.832 0 26.819 11.987 26.819 26.819s-11.987 26.819-26.82 26.819H26.82C11.987 120.889 0 108.902 0 94.069c0-14.83 11.987-26.818 26.819-26.818z"/><path fill="#2eb67d" d="M201.55 94.07c0-14.832 11.987-26.82 26.818-26.82s26.82 11.988 26.82 26.82s-11.988 26.819-26.82 26.819H201.55zm-13.41 0c0 14.832-11.988 26.819-26.82 26.819c-14.831 0-26.818-11.987-26.818-26.82V26.82C134.502 11.987 146.489 0 161.32 0s26.819 11.987 26.819 26.819z"/><path fill="#ecb22e" d="M161.32 201.55c14.832 0 26.82 11.987 26.82 26.818s-11.988 26.82-26.82 26.82c-14.831 0-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831 0-26.818-11.988-26.818-26.82c0-14.831 11.987-26.818 26.819-26.818h67.25c14.832 0 26.82 11.987 26.82 26.819s-11.988 26.819-26.82 26.819z"/></svg>`,
    "stackoverflow.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 304"><path fill="#bcbbbb" d="M216.33 276.188v-81.211h26.953v108.165H0V194.977h26.954v81.211z"/><path fill="#f48023" d="m56.708 187.276l132.318 27.654l5.6-26.604L62.31 160.672zm17.502-63.009l122.517 57.058l11.202-24.503L85.412 99.414zm33.955-60.208l103.964 86.462l17.152-20.653l-103.964-86.462zM175.375 0L153.67 16.102l80.511 108.515l21.703-16.102zM53.906 248.884h135.119V221.93H53.907z"/></svg>`,
    "amazon.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path fill="#FF9900" d="M257.2 162.7c-48.7 1.8-169.5 15.5-169.5 117.5c0 109.5 138.3 114 183.5 43.2c6.5 10.2 35.4 37.5 45.3 46.8l56.8-56S341 288.9 341 261.4V114.3C341 89 316.5 32 228.7 32C140.7 32 94 87 94 136.3l73.5 6.8c16.3-49.5 54.2-49.5 54.2-49.5c40.7-.1 35.5 29.8 35.5 69.1m0 86.8c0 80-84.2 68-84.2 17.2c0-47.2 50.5-56.7 84.2-57.8zm136 163.5c-7.7 10-70 67-174.5 67S34.2 408.5 9.7 379c-6.8-7.7 1-11.3 5.5-8.3C88.5 415.2 203 488.5 387.7 401c7.5-3.7 13.3 2 5.5 12m39.8 2.2c-6.5 15.8-16 26.8-21.2 31c-5.5 4.5-9.5 2.7-6.5-3.8s19.3-46.5 12.7-55c-6.5-8.3-37-4.3-48-3.2c-10.8 1-13 2-14-.3c-2.3-5.7 21.7-15.5 37.5-17.5c15.7-1.8 41-.8 46 5.7c3.7 5.1 0 27.1-6.5 43.1"/></svg>`,
    "amazon.in": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path fill="#FF9900" d="M257.2 162.7c-48.7 1.8-169.5 15.5-169.5 117.5c0 109.5 138.3 114 183.5 43.2c6.5 10.2 35.4 37.5 45.3 46.8l56.8-56S341 288.9 341 261.4V114.3C341 89 316.5 32 228.7 32C140.7 32 94 87 94 136.3l73.5 6.8c16.3-49.5 54.2-49.5 54.2-49.5c40.7-.1 35.5 29.8 35.5 69.1m0 86.8c0 80-84.2 68-84.2 17.2c0-47.2 50.5-56.7 84.2-57.8zm136 163.5c-7.7 10-70 67-174.5 67S34.2 408.5 9.7 379c-6.8-7.7 1-11.3 5.5-8.3C88.5 415.2 203 488.5 387.7 401c7.5-3.7 13.3 2 5.5 12m39.8 2.2c-6.5 15.8-16 26.8-21.2 31c-5.5 4.5-9.5 2.7-6.5-3.8s19.3-46.5 12.7-55c-6.5-8.3-37-4.3-48-3.2c-10.8 1-13 2-14-.3c-2.3-5.7 21.7-15.5 37.5-17.5c15.7-1.8 41-.8 46 5.7c3.7 5.1 0 27.1-6.5 43.1"/></svg>`,
    "bing.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="#2582F3" d="m4.807 0l6.391 2.25v22.495l9.005-5.193l-4.411-2.073l-2.786-6.932l14.188 4.984v7.245L11.204 32l-6.396-3.563z"/></svg>`,
    "duckduckgo.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 255"><defs><linearGradient id="eh-duckduckgocom-SVGG0F7Qb6R" x1="71.005%" x2="0%" y1="100%" y2="100%"><stop offset="0%" stop-color="#394a9f"/><stop offset="100%" stop-color="#6176b9"/></linearGradient></defs><path fill="#de5833" d="M128.145 18.841c60.002 0 108.643 48.641 108.643 108.643c0 60.001-48.641 108.642-108.643 108.642c-60.001 0-108.642-48.641-108.642-108.642c0-60.002 48.641-108.643 108.642-108.643"/><path fill="#de5833" d="M128.143 254.922c70.383 0 127.44-57.057 127.44-127.44S198.526.042 128.143.042S.703 57.099.703 127.482s57.057 127.44 127.44 127.44m0-10.62c-64.518 0-116.82-52.302-116.82-116.82s52.302-116.82 116.82-116.82s116.82 52.302 116.82 116.82s-52.302 116.82-116.82 116.82"/><path fill="#d5d7d8" d="M75.219 54.13c-.021-1.827 1.306-2.85 3.069-3.567c-.807.132-1.58.334-2.276.646c-1.838.833-3.212 3.987-3.199 5.48c8.923-.902 22.118-.278 31.767 2.602c.712-.1 1.424-.2 2.147-.283c-9.624-4.273-21.066-5.923-31.508-4.878m1.829-10.98c.201-.036.405-.061.607-.095c-1.925.239-2.94.927-4.385 1.164c1.569.139 7.514 2.914 11.25 4.44c.524-.199.996-.42 1.381-.681c-1.937-.286-6.75-4.636-8.853-4.828m9.278 21.606c-.535.206-1.043.421-1.483.652c-14.545 7.663-20.97 25.562-17.141 47.01c3.495 19.518 17.82 86.205 24.379 117.571c1.915.673 3.853 1.298 5.815 1.865c-5.841-28.24-21.784-102.24-25.504-123.023c-3.771-21.143-.102-36.314 13.934-44.075"/><path fill="#fff" d="M145.184 218.618c-.24.16-.526.31-.831.456c-.226.876-.571 1.54-1.074 1.874c-3.004 1.993-11.489 2.997-15.969 1.993c-.771-.171-1.355-.454-1.811-.843c-7.649 4.247-18.649 9.901-20.883 8.627c-3.49-2.001-3.996-28.451-3.49-34.942c.369-4.9 17.581 3.037 25.954 7.2c1.851-1.729 6.386-2.886 10.4-3.279c-6.065-14.761-10.538-31.645-7.796-43.618c-3.79-2.641-8.813-8.766-7.767-15.159c.806-4.866 13.38-14.072 22.283-14.628c8.923-.563 11.704-.436 19.138-2.216l1.209-.29c4.576-16.087-6.399-44.074-18.641-56.321c-3.991-3.991-10.127-6.503-17.041-7.829c-2.659-3.649-6.948-7.138-13.02-10.369c-11.275-5.986-25.209-8.423-38.19-6.219c-.202.034-.406.059-.607.095c2.103.192 6.916 4.542 8.853 4.828c-.385.261-.857.482-1.381.681c-1.818.692-4.289 1.112-6.232 1.904c-1.763.717-3.09 1.74-3.069 3.567c10.442-1.045 21.884.605 31.508 4.878c-.723.083-1.435.183-2.147.283c-6.825.96-13.098 2.728-17.63 5.119c-.213.111-.415.231-.624.346c-14.036 7.761-17.705 22.932-13.934 44.075C76.112 129.614 92.159 204.76 98 233c9.603 2.779 18.582 5 29.08 5c8.912 0 19.631-1.975 27.92-4c-2.911-5.613-6.656-11.82-8.964-16.271c-.308.367-.551.688-.852.889m5.873-106.561c-3.804 0-6.907-3.094-6.907-6.92c0-3.808 3.103-6.903 6.907-6.903c3.825 0 6.916 3.095 6.916 6.903a6.91 6.91 0 0 1-6.916 6.92m4.161-26.008s-4.357-2.489-7.738-2.447c-6.948.091-8.84 3.161-8.84 3.161s1.166-7.318 10.051-5.85c4.817.801 6.527 5.136 6.527 5.136m-73.255 8.997s-3.129-6.973 5.21-10.39c8.348-3.418 12.413 1.945 12.413 1.945s-6.062-2.742-11.956.962c-5.884 3.7-5.667 7.483-5.667 7.483m7.29 14.862a8.04 8.04 0 0 1 8.047-8.044a8.04 8.04 0 0 1 8.04 8.044c0 4.447-3.6 8.041-8.04 8.041a8.034 8.034 0 0 1-8.047-8.041"/><path fill="#2d4f8e" d="M105.34 109.908a8.04 8.04 0 0 0-8.04-8.044a8.04 8.04 0 0 0-8.047 8.044a8.034 8.034 0 0 0 8.047 8.041c4.44 0 8.04-3.594 8.04-8.041m-4.478-.591a2.09 2.09 0 0 1-2.081-2.09a2.085 2.085 0 1 1 4.171 0a2.09 2.09 0 0 1-2.09 2.09"/><path fill="#fff" d="M100.862 105.139a2.085 2.085 0 0 0-2.081 2.088c0 1.154.939 2.093 2.081 2.09a2.09 2.09 0 0 0 2.09-2.09a2.087 2.087 0 0 0-2.09-2.088"/><path fill="#2d4f8e" d="M151.057 98.234c-3.804 0-6.907 3.095-6.907 6.903c0 3.826 3.103 6.92 6.907 6.92a6.91 6.91 0 0 0 6.916-6.92c0-3.808-3.091-6.903-6.916-6.903m3.067 6.394c-.975 0-1.78-.793-1.78-1.789c0-.983.805-1.79 1.78-1.79c1.017 0 1.797.807 1.797 1.79c0 .996-.78 1.789-1.797 1.789"/><path fill="#fff" d="M154.124 101.049c-.975 0-1.78.807-1.78 1.79c0 .996.805 1.789 1.78 1.789a1.773 1.773 0 0 0 1.797-1.789c0-.983-.78-1.79-1.797-1.79"/><path fill="url(#eh-duckduckgocom-SVGG0F7Qb6R)" d="M33.586 44.601s-4.065-5.363-12.413-1.945c-8.339 3.417-5.21 10.39-5.21 10.39s-.217-3.783 5.667-7.483c5.894-3.704 11.956-.962 11.956-.962" transform="translate(66 42)"/><path fill="url(#eh-duckduckgocom-SVGG0F7Qb6R)" d="M82.691 38.913c-8.885-1.468-10.051 5.85-10.051 5.85s1.892-3.07 8.84-3.161c3.381-.042 7.738 2.447 7.738 2.447s-1.71-4.335-6.527-5.136" transform="translate(66 42)"/><path fill="#fdd209" d="M144.2 126.299c-8.903.556-21.477 9.762-22.283 14.628c-1.046 6.393 3.977 12.518 7.767 15.159l.031.023c3.789 2.636 29.018 11.147 41.535 10.911c12.531-.244 33.111-7.918 30.851-14.067c-2.25-6.151-22.689 5.427-44.007 3.451c-15.788-1.467-18.575-8.54-15.079-13.706c4.397-6.493 12.406 1.232 25.616-2.721c13.23-3.942 31.732-10.998 38.597-14.84c15.873-8.849-6.642-12.519-11.96-10.064c-5.041 2.329-22.587 6.757-30.721 8.72l-1.209.29c-7.434 1.78-10.215 1.653-19.138 2.216"/><path fill="#65bc46" d="M124.316 206.97c0-.921.741-1.736 1.917-2.431c.033-.559.337-1.079.847-1.556c-8.373-4.163-25.585-12.1-25.954-7.2c-.506 6.491 0 32.941 3.49 34.942c2.234 1.274 13.234-4.38 20.883-8.627c-2.207-1.881-1.183-6.447-1.183-15.128m21.609 10.716l.111.043c6.854 2.645 20.498 7.624 23.461 6.537c3.995-1.527 2.995-33.453-1.489-34.47c-3.592-.797-17.343 8.892-22.753 12.839c.957 4.041 2.115 12.045.67 15.051"/><path fill="#43a244" d="M129.214 220.611c-4.495-.996-2.993-5.493-2.993-15.971c0-.034.01-.067.012-.101c-1.176.695-1.917 1.51-1.917 2.431c0 8.681-1.024 13.247 1.183 15.128c.456.389 1.04.672 1.811.843c4.48 1.004 12.965 0 15.969-1.993c.503-.334.848-.998 1.074-1.874c-3.516 1.684-11.024 2.473-15.139 1.537"/><path fill="#65bc46" d="M127.08 202.983c-.51.477-.814.997-.847 1.556c-.002.034-.012.067-.012.101c0 10.478-1.502 14.975 2.993 15.971c4.115.936 11.623.147 15.139-1.537c.305-.146.591-.296.831-.456c.301-.201.544-.522.741-.932c1.445-3.006.287-11.01-.67-15.051c-.211-.889-.411-1.589-.572-1.999c-.413-1.022-3.594-1.285-7.203-.932c-4.014.393-8.549 1.55-10.4 3.279"/></svg>`,
    "claude.ai": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 257"><path fill="#d97757" d="m50.228 170.321l50.357-28.257l.843-2.463l-.843-1.361h-2.462l-8.426-.518l-28.775-.778l-24.952-1.037l-24.175-1.296l-6.092-1.297L0 125.796l.583-3.759l5.12-3.434l7.324.648l16.202 1.101l24.304 1.685l17.629 1.037l26.118 2.722h4.148l.583-1.685l-1.426-1.037l-1.101-1.037l-25.147-17.045l-27.22-18.017l-14.258-10.37l-7.713-5.25l-3.888-4.925l-1.685-10.758l7-7.713l9.397.649l2.398.648l9.527 7.323l20.35 15.75L94.817 91.9l3.889 3.24l1.555-1.102l.195-.777l-1.75-2.917l-14.453-26.118l-15.425-26.572l-6.87-11.018l-1.814-6.61c-.648-2.723-1.102-4.991-1.102-7.778l7.972-10.823L71.42 0l10.63 1.426l4.472 3.888l6.61 15.101l10.694 23.786l16.591 32.34l4.861 9.592l2.592 8.879l.973 2.722h1.685v-1.556l1.36-18.211l2.528-22.36l2.463-28.776l.843-8.1l4.018-9.722l7.971-5.25l6.222 2.981l5.12 7.324l-.713 4.73l-3.046 19.768l-5.962 30.98l-3.889 20.739h2.268l2.593-2.593l10.499-13.934l17.628-22.036l7.778-8.749l9.073-9.657l5.833-4.601h11.018l8.1 12.055l-3.628 12.443l-11.342 14.388l-9.398 12.184l-13.48 18.147l-8.426 14.518l.778 1.166l2.01-.194l30.46-6.481l16.462-2.982l19.637-3.37l8.88 4.148l.971 4.213l-3.5 8.62l-20.998 5.184l-24.628 4.926l-36.682 8.685l-.454.324l.519.648l16.526 1.555l7.065.389h17.304l32.21 2.398l8.426 5.574l5.055 6.805l-.843 5.184l-12.962 6.611l-17.498-4.148l-40.83-9.721l-14-3.5h-1.944v1.167l11.666 11.406l21.387 19.314l26.767 24.887l1.36 6.157l-3.434 4.86l-3.63-.518l-23.526-17.693l-9.073-7.972l-20.545-17.304h-1.36v1.814l4.73 6.935l25.017 37.59l1.296 11.536l-1.814 3.76l-6.481 2.268l-7.13-1.297l-14.647-20.544l-15.1-23.138l-12.185-20.739l-1.49.843l-7.194 77.448l-3.37 3.953l-7.778 2.981l-6.48-4.925l-3.436-7.972l3.435-15.749l4.148-20.544l3.37-16.333l3.046-20.285l1.815-6.74l-.13-.454l-1.49.194l-15.295 20.999l-23.267 31.433l-18.406 19.702l-4.407 1.75l-7.648-3.954l.713-7.064l4.277-6.286l25.47-32.405l15.36-20.092l9.917-11.6l-.065-1.686h-.583L44.07 198.125l-12.055 1.555l-5.185-4.86l.648-7.972l2.463-2.593l20.35-13.999z"/></svg>`,
    "gemini.google.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><linearGradient id="eh-geminigooglecom-gemGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#4285F4"/><stop offset="50%" stop-color="#9B72CB"/><stop offset="100%" stop-color="#D96570"/></linearGradient></defs><path fill="url(#eh-geminigooglecom-gemGrad)" d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68q.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58a12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68q-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96q2.19.93 3.81 2.55t2.55 3.81"/></svg>`,
    "microsoft.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path fill="#f1511b" d="M121.666 121.666H0V0h121.666z"/><path fill="#80cc28" d="M256 121.666H134.335V0H256z"/><path fill="#00adef" d="M121.663 256.002H0V134.336h121.663z"/><path fill="#fbbc09" d="M256 256.002H134.335V134.336H256z"/></svg>`,
    "trello.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><defs><linearGradient id="eh-trellocom-SVG2lcyn7oz" x1="50%" x2="50%" y1="0%" y2="100%"><stop offset="0%" stop-color="#0091e6"/><stop offset="100%" stop-color="#0079bf"/></linearGradient></defs><rect width="256" height="256" fill="url(#eh-trellocom-SVG2lcyn7oz)" rx="25"/><rect width="78.08" height="112" x="144.64" y="33.28" fill="#fff" rx="12"/><rect width="78.08" height="176" x="33.28" y="33.28" fill="#fff" rx="12"/></svg>`,
    "zoom.us": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><defs><linearGradient id="eh-zoomus-SVGElB4fdaE" x1="23.666%" x2="76.334%" y1="95.612%" y2="4.388%"><stop offset="0%" stop-color="#0845bf"/><stop offset="19.11%" stop-color="#0950de"/><stop offset="38.23%" stop-color="#0b59f6"/><stop offset="50%" stop-color="#0b5cff"/><stop offset="67.32%" stop-color="#0e5efe"/><stop offset="77.74%" stop-color="#1665fc"/><stop offset="86.33%" stop-color="#246ff9"/><stop offset="93.88%" stop-color="#387ff4"/><stop offset="100%" stop-color="#4f90ee"/></linearGradient></defs><path fill="url(#eh-zoomus-SVGElB4fdaE)" d="M256 128c0 13.568-1.024 27.136-3.328 40.192c-6.912 43.264-41.216 77.568-84.48 84.48C155.136 254.976 141.568 256 128 256s-27.136-1.024-40.192-3.328c-43.264-6.912-77.568-41.216-84.48-84.48C1.024 155.136 0 141.568 0 128s1.024-27.136 3.328-40.192c6.912-43.264 41.216-77.568 84.48-84.48C100.864 1.024 114.432 0 128 0s27.136 1.024 40.192 3.328c43.264 6.912 77.568 41.216 84.48 84.48C254.976 100.864 256 114.432 256 128"/><path fill="#fff" d="M204.032 207.872H75.008c-8.448 0-16.64-4.608-20.48-12.032c-4.608-8.704-2.816-19.2 4.096-26.112l89.856-89.856H83.968c-17.664 0-32-14.336-32-32h118.784c8.448 0 16.64 4.608 20.48 12.032c4.608 8.704 2.816 19.2-4.096 26.112l-89.6 90.112h74.496c17.664 0 32 14.08 32 31.744"/></svg>`,
    "telegram.org": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><defs><linearGradient id="eh-telegramorg-SVG6DaOZcwt" x1="50%" x2="50%" y1="0%" y2="100%"><stop offset="0%" stop-color="#2aabee"/><stop offset="100%" stop-color="#229ed9"/></linearGradient></defs><path fill="url(#eh-telegramorg-SVG6DaOZcwt)" d="M128 0C94.06 0 61.48 13.494 37.5 37.49A128.04 128.04 0 0 0 0 128c0 33.934 13.5 66.514 37.5 90.51C61.48 242.506 94.06 256 128 256s66.52-13.494 90.5-37.49c24-23.996 37.5-56.576 37.5-90.51s-13.5-66.514-37.5-90.51C194.52 13.494 161.94 0 128 0"/><path fill="#fff" d="M57.94 126.648q55.98-24.384 74.64-32.152c35.56-14.786 42.94-17.354 47.76-17.441c1.06-.017 3.42.245 4.96 1.49c1.28 1.05 1.64 2.47 1.82 3.467c.16.996.38 3.266.2 5.038c-1.92 20.24-10.26 69.356-14.5 92.026c-1.78 9.592-5.32 12.808-8.74 13.122c-7.44.684-13.08-4.912-20.28-9.63c-11.26-7.386-17.62-11.982-28.56-19.188c-12.64-8.328-4.44-12.906 2.76-20.386c1.88-1.958 34.64-31.748 35.26-34.45c.08-.338.16-1.598-.6-2.262c-.74-.666-1.84-.438-2.64-.258c-1.14.256-19.12 12.152-54 35.686c-5.1 3.508-9.72 5.218-13.88 5.128c-4.56-.098-13.36-2.584-19.9-4.708c-8-2.606-14.38-3.984-13.82-8.41c.28-2.304 3.46-4.662 9.52-7.072"/></svg>`,
    "web.telegram.org": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><defs><linearGradient id="eh-webtelegramorg-SVG6DaOZcwt" x1="50%" x2="50%" y1="0%" y2="100%"><stop offset="0%" stop-color="#2aabee"/><stop offset="100%" stop-color="#229ed9"/></linearGradient></defs><path fill="url(#eh-webtelegramorg-SVG6DaOZcwt)" d="M128 0C94.06 0 61.48 13.494 37.5 37.49A128.04 128.04 0 0 0 0 128c0 33.934 13.5 66.514 37.5 90.51C61.48 242.506 94.06 256 128 256s66.52-13.494 90.5-37.49c24-23.996 37.5-56.576 37.5-90.51s-13.5-66.514-37.5-90.51C194.52 13.494 161.94 0 128 0"/><path fill="#fff" d="M57.94 126.648q55.98-24.384 74.64-32.152c35.56-14.786 42.94-17.354 47.76-17.441c1.06-.017 3.42.245 4.96 1.49c1.28 1.05 1.64 2.47 1.82 3.467c.16.996.38 3.266.2 5.038c-1.92 20.24-10.26 69.356-14.5 92.026c-1.78 9.592-5.32 12.808-8.74 13.122c-7.44.684-13.08-4.912-20.28-9.63c-11.26-7.386-17.62-11.982-28.56-19.188c-12.64-8.328-4.44-12.906 2.76-20.386c1.88-1.958 34.64-31.748 35.26-34.45c.08-.338.16-1.598-.6-2.262c-.74-.666-1.84-.438-2.64-.258c-1.14.256-19.12 12.152-54 35.686c-5.1 3.508-9.72 5.218-13.88 5.128c-4.56-.098-13.36-2.584-19.9-4.708c-8-2.606-14.38-3.984-13.82-8.41c.28-2.304 3.46-4.662 9.52-7.072"/></svg>`,
    "pinterest.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path fill="#cb1f27" d="M0 128.002c0 52.414 31.518 97.442 76.619 117.239c-.36-8.938-.064-19.668 2.228-29.393c2.461-10.391 16.47-69.748 16.47-69.748s-4.089-8.173-4.089-20.252c0-18.969 10.994-33.136 24.686-33.136c11.643 0 17.268 8.745 17.268 19.217c0 11.704-7.465 29.211-11.304 45.426c-3.207 13.578 6.808 24.653 20.203 24.653c24.252 0 40.586-31.149 40.586-68.055c0-28.054-18.895-49.052-53.262-49.052c-38.828 0-63.017 28.956-63.017 61.3c0 11.152 3.288 19.016 8.438 25.106c2.368 2.797 2.697 3.922 1.84 7.134c-.614 2.355-2.024 8.025-2.608 10.272c-.852 3.242-3.479 4.401-6.409 3.204c-17.884-7.301-26.213-26.886-26.213-48.902c0-36.361 30.666-79.961 91.482-79.961c48.87 0 81.035 35.364 81.035 73.325c0 50.213-27.916 87.726-69.066 87.726c-13.819 0-26.818-7.47-31.271-15.955c0 0-7.431 29.492-9.005 35.187c-2.714 9.869-8.026 19.733-12.883 27.421a127.9 127.9 0 0 0 36.277 5.249c70.684 0 127.996-57.309 127.996-128.005C256.001 57.309 198.689 0 128.005 0C57.314 0 0 57.309 0 128.002"/></svg>`,
    "threads.net": `<svg fill="#ffffff" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 292"><path d="M130.261 291.804h-.087c-43.537-.291-77.007-14.648-99.505-42.661C10.68 224.193.35 189.498 0 146.019v-.204C.35 102.307 10.68 67.64 30.698 42.69C53.167 14.649 86.666.291 130.174 0h.175c33.382.233 61.308 8.812 82.99 25.504C233.734 41.203 248.091 63.555 256 91.977l-24.803 6.916c-13.423-48.148-47.39-72.747-100.965-73.127c-35.366.263-62.125 11.38-79.516 33.033c-16.254 20.28-24.658 49.577-24.979 87.103c.321 37.526 8.725 66.823 25.008 87.104c17.391 21.68 44.15 32.799 79.516 33.032c31.895-.233 52.992-7.674 70.53-24.862c20.017-19.609 19.667-43.683 13.248-58.331c-3.765-8.638-10.622-15.816-19.872-21.273c-2.335 16.429-7.558 29.735-15.612 39.773c-10.767 13.394-26.029 20.718-45.346 21.769c-14.62.788-28.714-2.656-39.627-9.747c-12.927-8.374-20.485-21.155-21.302-36.037c-.788-14.474 4.96-27.78 16.166-37.468c10.71-9.25 25.766-14.678 43.566-15.7c13.102-.729 25.387-.145 36.71 1.722c-1.518-9.016-4.553-16.195-9.105-21.36c-6.245-7.12-15.903-10.738-28.684-10.826h-.35c-10.272 0-24.22 2.83-33.091 16.05L76.132 95.42c11.905-17.683 31.223-27.43 54.45-27.43h.526c38.839.234 61.979 24.016 64.284 65.51a163 163 0 0 1 3.91 1.722c18.121 8.52 31.37 21.419 38.344 37.322c9.687 22.148 10.592 58.244-18.822 87.045c-22.498 22.002-49.782 31.953-88.475 32.215zm12.198-142.138c-2.947 0-5.924.088-8.988.263c-22.323 1.255-36.242 11.497-35.454 26.058c.817 15.262 17.654 22.352 33.85 21.477c14.881-.788 34.257-6.595 37.525-45.113c-8.228-1.78-17.245-2.685-26.933-2.685"/></svg>`,
    "threads.com": `<svg fill="#ffffff" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 292"><path d="M130.261 291.804h-.087c-43.537-.291-77.007-14.648-99.505-42.661C10.68 224.193.35 189.498 0 146.019v-.204C.35 102.307 10.68 67.64 30.698 42.69C53.167 14.649 86.666.291 130.174 0h.175c33.382.233 61.308 8.812 82.99 25.504C233.734 41.203 248.091 63.555 256 91.977l-24.803 6.916c-13.423-48.148-47.39-72.747-100.965-73.127c-35.366.263-62.125 11.38-79.516 33.033c-16.254 20.28-24.658 49.577-24.979 87.103c.321 37.526 8.725 66.823 25.008 87.104c17.391 21.68 44.15 32.799 79.516 33.032c31.895-.233 52.992-7.674 70.53-24.862c20.017-19.609 19.667-43.683 13.248-58.331c-3.765-8.638-10.622-15.816-19.872-21.273c-2.335 16.429-7.558 29.735-15.612 39.773c-10.767 13.394-26.029 20.718-45.346 21.769c-14.62.788-28.714-2.656-39.627-9.747c-12.927-8.374-20.485-21.155-21.302-36.037c-.788-14.474 4.96-27.78 16.166-37.468c10.71-9.25 25.766-14.678 43.566-15.7c13.102-.729 25.387-.145 36.71 1.722c-1.518-9.016-4.553-16.195-9.105-21.36c-6.245-7.12-15.903-10.738-28.684-10.826h-.35c-10.272 0-24.22 2.83-33.091 16.05L76.132 95.42c11.905-17.683 31.223-27.43 54.45-27.43h.526c38.839.234 61.979 24.016 64.284 65.51a163 163 0 0 1 3.91 1.722c18.121 8.52 31.37 21.419 38.344 37.322c9.687 22.148 10.592 58.244-18.822 87.045c-22.498 22.002-49.782 31.953-88.475 32.215zm12.198-142.138c-2.947 0-5.924.088-8.988.263c-22.323 1.255-36.242 11.497-35.454 26.058c.817 15.262 17.654 22.352 33.85 21.477c14.881-.788 34.257-6.595 37.525-45.113c-8.228-1.78-17.245-2.685-26.933-2.685"/></svg>`,
    "bsky.app": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 226"><path fill="#1185fe" d="M55.491 15.172c29.35 22.035 60.917 66.712 72.509 90.686c11.592-23.974 43.159-68.651 72.509-90.686C221.686-.727 256-13.028 256 26.116c0 7.818-4.482 65.674-7.111 75.068c-9.138 32.654-42.436 40.983-72.057 35.942c51.775 8.812 64.946 38 36.501 67.187c-54.021 55.433-77.644-13.908-83.696-31.676c-1.11-3.257-1.63-4.78-1.637-3.485c-.008-1.296-.527.228-1.637 3.485c-6.052 17.768-29.675 87.11-83.696 31.676c-28.445-29.187-15.274-58.375 36.5-67.187c-29.62 5.041-62.918-3.288-72.056-35.942C4.482 91.79 0 33.934 0 26.116C0-13.028 34.314-.727 55.491 15.172"/></svg>`,
    "snapchat.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#FFFC00" d="M12.206.793c.99 0 4.347.276 5.93 3.821c.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51c.075.045.203.09.401.09c.3-.016.659-.12 1.033-.301a1 1 0 0 1 .464-.104c.182 0 .359.029.509.09c.45.149.734.479.734.838q.022.674-1.213 1.168c-.089.029-.209.075-.344.119c-.45.135-1.139.36-1.333.81c-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014c.255.044.435.27.42.509a.6.6 0 0 1-.045.225c-.24.569-1.273.988-3.146 1.271c-.059.091-.12.375-.164.57c-.029.179-.074.36-.134.553c-.076.271-.27.405-.555.405h-.03a3 3 0 0 1-.538-.074a6 6 0 0 0-1.273-.135c-.3 0-.599.015-.913.074c-.6.104-1.123.464-1.723.884c-.853.599-1.826 1.288-3.294 1.288c-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288c-.599-.42-1.107-.779-1.707-.884a7 7 0 0 0-.928-.074c-.54 0-.958.089-1.272.149a3 3 0 0 1-.54.074c-.374 0-.523-.224-.583-.42c-.061-.192-.09-.389-.135-.567c-.046-.181-.105-.494-.166-.57c-1.918-.222-2.95-.642-3.189-1.226a.6.6 0 0 1-.055-.225a.496.496 0 0 1 .42-.509c3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869c-.195-.434-.884-.658-1.332-.809a2 2 0 0 1-.346-.119c-1.107-.435-1.257-.93-1.197-1.273c.09-.479.674-.793 1.168-.793c.146 0 .27.029.383.074c.42.194.789.3 1.104.3c.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z"/></svg>`,
    "perplexity.ai": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 298"><path fill="#3f7e8b" d="m34.831 0l84.689 78.028V.18h16.486v78.197L221.074 0v88.964H256v128.322h-34.819v79.218l-85.175-74.833v75.692H119.52v-74.459l-84.593 74.508v-80.126H0V88.964h34.831zm72.26 105.248H16.487v95.753h18.42v-30.204zm-55.68 72.775v83.052l68.109-59.988v-84.926zm85.069 22.27v-84.212l68.128 61.865v39.34h.088v42.94zm84.701.708h18.333v-95.753h-89.93l71.597 64.87zM204.588 88.964V37.457l-55.904 51.507zm-97.368 0H51.317V37.457z"/></svg>`,
    "deepseek.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 189"><path fill="#4d6bfe" d="M253.314 15.812c-2.711-1.329-3.88 1.203-5.465 2.49c-.542.414-1.001.954-1.46 1.452c-3.963 4.232-8.594 7.013-14.643 6.68c-8.845-.497-16.396 2.284-23.071 9.048c-1.419-8.341-6.133-13.322-13.309-16.517c-3.754-1.66-7.55-3.32-10.179-6.931c-1.836-2.572-2.336-5.436-3.254-8.258c-.584-1.702-1.168-3.445-3.13-3.736c-2.127-.331-2.961 1.452-3.796 2.947c-3.337 6.101-4.63 12.824-4.506 19.63c.292 15.315 6.759 27.515 19.608 36.19c1.46.995 1.836 1.99 1.377 3.444c-.876 2.988-1.92 5.893-2.837 8.88c-.584 1.91-1.46 2.325-3.504 1.494c-7.051-2.945-13.142-7.304-18.524-12.574c-9.136-8.84-17.397-18.592-27.701-26.228a121 121 0 0 0-7.343-5.022c-10.513-10.209 1.377-18.593 4.13-19.588c2.879-1.038 1.002-4.607-8.302-4.565s-17.814 3.154-28.66 7.304c-1.586.623-3.255 1.079-4.966 1.452c-9.845-1.867-20.066-2.283-30.747-1.079c-20.108 2.241-36.17 11.745-47.976 27.972C.872 59.802-2.466 81.963 1.623 105.079c4.297 24.36 16.729 44.53 35.837 60.301c19.816 16.35 42.637 24.36 68.67 22.825c15.81-.913 33.416-3.029 53.275-19.837c5.005 2.49 10.262 3.486 18.982 4.233c6.717.623 13.183-.332 18.19-1.369c7.842-1.66 7.3-8.923 4.464-10.25c-22.988-10.708-17.94-6.35-22.529-9.878c11.681-13.82 29.287-28.18 36.17-74.702c.543-3.693.084-6.018 0-9.006c-.041-1.825.376-2.53 2.462-2.739c5.757-.664 11.348-2.24 16.48-5.062c14.893-8.134 20.9-21.498 22.318-37.517c.21-2.449-.041-4.98-2.628-6.266M123.526 159.985c-22.278-17.513-33.083-23.282-37.547-23.033c-4.172.25-3.42 5.022-2.503 8.135c.96 3.07 2.211 5.187 3.963 7.884c1.21 1.785 2.045 4.44-1.21 6.433c-7.175 4.44-19.65-1.494-20.234-1.784c-14.518-8.55-26.658-19.839-35.21-35.276c-8.261-14.858-13.058-30.794-13.851-47.81c-.21-4.107 1-5.56 5.09-6.307c5.38-.996 10.93-1.204 16.311-.416C61.073 71.131 80.43 81.3 96.66 97.401c9.261 9.172 16.27 20.129 23.488 30.836c7.676 11.37 15.936 22.203 26.45 31.084c3.712 3.112 6.674 5.478 9.511 7.221c-8.552.955-22.82 1.163-32.582-6.557m10.68-68.684a3.27 3.27 0 0 1 3.296-3.278c.418 0 .793.082 1.127.206c.46.167.876.416 1.21.789c.584.581.918 1.41.918 2.283a3.267 3.267 0 0 1-3.296 3.278c-1.835 0-3.254-1.452-3.254-3.278m33.167 17.016c-2.128.872-4.255 1.618-6.3 1.701c-3.17.166-6.633-1.121-8.51-2.698c-2.92-2.449-5.006-3.817-5.882-8.092c-.376-1.826-.167-4.649.167-6.267c.75-3.486-.084-5.726-2.545-7.76c-2.003-1.661-4.548-2.117-7.343-2.117c-1.043 0-2.002-.457-2.712-.83c-1.168-.581-2.127-2.034-1.21-3.818c.293-.58 1.711-1.992 2.045-2.24c3.797-2.16 8.177-1.453 12.224.165c3.755 1.535 6.592 4.358 10.68 8.341c4.172 4.814 4.923 6.143 7.3 9.753c1.879 2.822 3.59 5.727 4.757 9.048c.71 2.075-.209 3.776-2.67 4.814z"/></svg>`,
    "outlook.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#0078D4" d="M8.56 12.03q0 .38-.06.73q-.11.34-.3.62q-.2.27-.49.43q-.3.16-.71.16q-.42 0-.71-.17t-.48-.45t-.27-.63q-.09-.35-.09-.72q0-.36.09-.72q.08-.35.27-.63t.5-.45q.3-.17.72-.17q.43 0 .72.17q.3.18.48.46q.18.29.27.64q.06.36.06.73M22 12v7.81q0 .39-.27.69q-.28.25-.67.25H7.94q-.39 0-.67-.25q-.27-.3-.27-.69V17H2.83q-.33 0-.59-.24Q2 16.5 2 16.17V7.83q0-.33.24-.59Q2.5 7 2.83 7h5.42V4.13q0-.37.25-.63q.26-.25.63-.25h10.74q.37 0 .63.25q.25.26.25.63v6.91l1.04.6h.01q.08.06.14.16q.06.09.06.2m-5-6.87v2.5h2.5v-2.5M17 8.88v2.5h2.5v-2.5M17 12.63v1.52l2.54-1.52m-6.91-7.5v2.5h3.12v-2.5m-3.12 3.75v2.5h3.12v-2.5m-3.12 3.75v1.69l2.01 1.24l1.11-.66v-2.27M9.5 5.13V7h1.77q.06 0 .11.04V5.12M7 15.32q.73 0 1.32-.26q.58-.26.99-.71q.4-.45.6-1.07q.21-.62.22-1.34q0-.69-.21-1.29q-.2-.59-.6-1.03q-.39-.44-.95-.69q-.57-.25-1.29-.25q-.77 0-1.37.25q-.59.25-1 .7q-.41.46-.62 1.08q-.21.63-.21 1.37q0 .7.21 1.3q.22.59.62 1.02t.97.68q.58.24 1.32.24m1.25 4.18h10.32L12 15.4v.77q0 .33-.24.59q-.26.24-.59.24H8.25m12.5 2.39v-6.03l-4.92 2.95Z"/></svg>`,
    "outlook.live.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#0078D4" d="M8.56 12.03q0 .38-.06.73q-.11.34-.3.62q-.2.27-.49.43q-.3.16-.71.16q-.42 0-.71-.17t-.48-.45t-.27-.63q-.09-.35-.09-.72q0-.36.09-.72q.08-.35.27-.63t.5-.45q.3-.17.72-.17q.43 0 .72.17q.3.18.48.46q.18.29.27.64q.06.36.06.73M22 12v7.81q0 .39-.27.69q-.28.25-.67.25H7.94q-.39 0-.67-.25q-.27-.3-.27-.69V17H2.83q-.33 0-.59-.24Q2 16.5 2 16.17V7.83q0-.33.24-.59Q2.5 7 2.83 7h5.42V4.13q0-.37.25-.63q.26-.25.63-.25h10.74q.37 0 .63.25q.25.26.25.63v6.91l1.04.6h.01q.08.06.14.16q.06.09.06.2m-5-6.87v2.5h2.5v-2.5M17 8.88v2.5h2.5v-2.5M17 12.63v1.52l2.54-1.52m-6.91-7.5v2.5h3.12v-2.5m-3.12 3.75v2.5h3.12v-2.5m-3.12 3.75v1.69l2.01 1.24l1.11-.66v-2.27M9.5 5.13V7h1.77q.06 0 .11.04V5.12M7 15.32q.73 0 1.32-.26q.58-.26.99-.71q.4-.45.6-1.07q.21-.62.22-1.34q0-.69-.21-1.29q-.2-.59-.6-1.03q-.39-.44-.95-.69q-.57-.25-1.29-.25q-.77 0-1.37.25q-.59.25-1 .7q-.41.46-.62 1.08q-.21.63-.21 1.37q0 .7.21 1.3q.22.59.62 1.02t.97.68q.58.24 1.32.24m1.25 4.18h10.32L12 15.4v.77q0 .33-.24.59q-.26.24-.59.24H8.25m12.5 2.39v-6.03l-4.92 2.95Z"/></svg>`,
    "mail.live.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#0078D4" d="M8.56 12.03q0 .38-.06.73q-.11.34-.3.62q-.2.27-.49.43q-.3.16-.71.16q-.42 0-.71-.17t-.48-.45t-.27-.63q-.09-.35-.09-.72q0-.36.09-.72q.08-.35.27-.63t.5-.45q.3-.17.72-.17q.43 0 .72.17q.3.18.48.46q.18.29.27.64q.06.36.06.73M22 12v7.81q0 .39-.27.69q-.28.25-.67.25H7.94q-.39 0-.67-.25q-.27-.3-.27-.69V17H2.83q-.33 0-.59-.24Q2 16.5 2 16.17V7.83q0-.33.24-.59Q2.5 7 2.83 7h5.42V4.13q0-.37.25-.63q.26-.25.63-.25h10.74q.37 0 .63.25q.25.26.25.63v6.91l1.04.6h.01q.08.06.14.16q.06.09.06.2m-5-6.87v2.5h2.5v-2.5M17 8.88v2.5h2.5v-2.5M17 12.63v1.52l2.54-1.52m-6.91-7.5v2.5h3.12v-2.5m-3.12 3.75v2.5h3.12v-2.5m-3.12 3.75v1.69l2.01 1.24l1.11-.66v-2.27M9.5 5.13V7h1.77q.06 0 .11.04V5.12M7 15.32q.73 0 1.32-.26q.58-.26.99-.71q.4-.45.6-1.07q.21-.62.22-1.34q0-.69-.21-1.29q-.2-.59-.6-1.03q-.39-.44-.95-.69q-.57-.25-1.29-.25q-.77 0-1.37.25q-.59.25-1 .7q-.41.46-.62 1.08q-.21.63-.21 1.37q0 .7.21 1.3q.22.59.62 1.02t.97.68q.58.24 1.32.24m1.25 4.18h10.32L12 15.4v.77q0 .33-.24.59q-.26.24-.59.24H8.25m12.5 2.39v-6.03l-4.92 2.95Z"/></svg>`,
    "teams.microsoft.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 239"><defs><linearGradient id="eh-teamsmicrosoftcom-SVGCo9xpmZW" x1="17.372%" x2="82.628%" y1="-6.51%" y2="106.51%"><stop offset="0%" stop-color="#5a62c3"/><stop offset="50%" stop-color="#4d55bd"/><stop offset="100%" stop-color="#3940ab"/></linearGradient><path id="eh-teamsmicrosoftcom-SVGhJCUgeMn" d="M136.93 64.476v12.8a32.7 32.7 0 0 1-5.953-.952a38.7 38.7 0 0 1-26.79-22.742h21.848c6.008.022 10.872 4.887 10.895 10.894"/></defs><path fill="#5059c9" d="M178.563 89.302h66.125c6.248 0 11.312 5.065 11.312 11.312v60.231c0 22.96-18.613 41.574-41.573 41.574h-.197c-22.96.003-41.576-18.607-41.579-41.568V95.215a5.91 5.91 0 0 1 5.912-5.913"/><circle cx="223.256" cy="50.605" r="26.791" fill="#5059c9"/><circle cx="139.907" cy="38.698" r="38.698" fill="#7b83eb"/><path fill="#7b83eb" d="M191.506 89.302H82.355c-6.173.153-11.056 5.276-10.913 11.449v68.697c-.862 37.044 28.445 67.785 65.488 68.692c37.043-.907 66.35-31.648 65.489-68.692v-68.697c.143-6.173-4.74-11.296-10.913-11.449"/><path d="M142.884 89.302v96.268a10.96 10.96 0 0 1-6.787 10.062c-1.3.55-2.697.833-4.108.833H76.68c-.774-1.965-1.488-3.93-2.084-5.953a72.5 72.5 0 0 1-3.155-21.076v-68.703c-.143-6.163 4.732-11.278 10.895-11.43z" opacity=".1"/><path d="M136.93 89.302v102.222c0 1.411-.283 2.808-.833 4.108a10.96 10.96 0 0 1-10.062 6.787H79.48c-1.012-1.965-1.965-3.93-2.798-5.954a59 59 0 0 1-2.084-5.953a72.5 72.5 0 0 1-3.155-21.076v-68.703c-.143-6.163 4.732-11.278 10.895-11.43z" opacity=".2"/><path d="M136.93 89.302v90.315c-.045 5.998-4.896 10.85-10.895 10.895H74.597a72.5 72.5 0 0 1-3.155-21.076v-68.703c-.143-6.163 4.732-11.278 10.895-11.43z" opacity=".2"/><path d="M130.977 89.302v90.315c-.046 5.998-4.897 10.85-10.895 10.895H74.597a72.5 72.5 0 0 1-3.155-21.076v-68.703c-.143-6.163 4.732-11.278 10.895-11.43z" opacity=".2"/><path d="M142.884 58.523v18.753c-1.012.06-1.965.12-2.977.12s-1.965-.06-2.977-.12a32.7 32.7 0 0 1-5.953-.952a38.7 38.7 0 0 1-26.791-22.742a33 33 0 0 1-1.905-5.954h29.708c6.007.023 10.872 4.887 10.895 10.895" opacity=".1"/><use href="#eh-teamsmicrosoftcom-SVGhJCUgeMn" opacity=".2"/><use href="#eh-teamsmicrosoftcom-SVGhJCUgeMn" opacity=".2"/><path d="M130.977 64.476v11.848a38.7 38.7 0 0 1-26.791-22.743h15.896c6.008.023 10.872 4.888 10.895 10.895" opacity=".2"/><path fill="url(#eh-teamsmicrosoftcom-SVGCo9xpmZW)" d="M10.913 53.581h109.15c6.028 0 10.914 4.886 10.914 10.913v109.151c0 6.027-4.886 10.913-10.913 10.913H10.913C4.886 184.558 0 179.672 0 173.645V64.495C0 58.466 4.886 53.58 10.913 53.58"/><path fill="#fff" d="M94.208 95.125h-21.82v59.416H58.487V95.125H36.769V83.599h57.439z"/></svg>`,
    "onedrive.live.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 165"><path fill="#0364b8" d="m154.66 110.682l52.842-50.534c-10.976-42.8-54.57-68.597-97.37-57.62a80 80 0 0 0-46.952 33.51c.817-.02 91.48 74.644 91.48 74.644"/><path fill="#0078d4" d="m97.618 45.552l-.002.009a63.7 63.7 0 0 0-33.619-9.543c-.274 0-.544.017-.818.02C27.852 36.476-.432 65.47.005 100.798a63.97 63.97 0 0 0 11.493 35.798l79.165-9.915l60.694-48.94z"/><path fill="#1490df" d="M207.502 60.148a53 53 0 0 0-3.51-.131a51.8 51.8 0 0 0-20.61 4.254l-.002-.005l-32.022 13.475l35.302 43.607l63.11 15.341c13.62-25.283 4.164-56.82-21.12-70.44a52 52 0 0 0-21.148-6.1"/><path fill="#28a8ea" d="M11.498 136.596a63.91 63.91 0 0 0 52.5 27.417h139.994a51.99 51.99 0 0 0 45.778-27.323l-98.413-58.95z"/></svg>`,
    "meet.google.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 201"><defs><linearGradient id="eh-meetgooglecom-SVGn7MQdcpE" x1="128.8" x2="227.2" y1="104.44" y2="104.44" gradientUnits="userSpaceOnUse"><stop stop-color="#f6a100"/><stop offset="1" stop-color="#ffbe00"/></linearGradient><linearGradient id="eh-meetgooglecom-SVGg7gAEeAi" x1="136.22" x2="78.5" y1="91.32" y2="91.19" gradientUnits="userSpaceOnUse"><stop offset=".15" stop-color="#ffb5e8"/><stop offset="1" stop-color="#ffdbf5" stop-opacity="0"/></linearGradient><radialGradient id="eh-meetgooglecom-SVGYttsNcac" cx="0" cy="0" r="1" gradientTransform="matrix(-159.725 0 0 -135.852 160.325 96)" gradientUnits="userSpaceOnUse"><stop offset=".15" stop-color="#ffe921"/><stop offset="1" stop-color="#fec700"/></radialGradient><filter id="eh-meetgooglecom-SVG5vOj3Sef" width="166" height="180" x="45.91" y="8" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_37584_9338" stdDeviation="14"/></filter></defs><g transform="translate(-11.636 -39.273)scale(1.45454)"><path fill="url(#eh-meetgooglecom-SVGn7MQdcpE)" d="M110.015 108.88c-6.829-4.718-6.921-14.778-.179-19.62L165 49.643c7.94-5.701 19-.038 19 9.737v77.755c0 9.675-10.861 15.359-18.821 9.859z"/><path fill="url(#eh-meetgooglecom-SVGYttsNcac)" d="M8 71c0-24.3 19.7-44 44-44h64c11.046 0 20 8.954 20 20v98c0 11.046-8.954 20-20 20H28c-11.046 0-20-8.954-20-20z"/><g filter="url(#eh-meetgooglecom-SVG5vOj3Sef)" mask="url(#eh-meetgooglecom-SVGUq8hDd0H)"><path fill="url(#eh-meetgooglecom-SVGg7gAEeAi)" d="m73.906 99.198l110-63.198v124z"/></g><circle cx="38" cy="135" r="14" fill="#fff"/></g><mask id="eh-meetgooglecom-SVGUq8hDd0H" width="129" height="138" x="8" y="27" maskUnits="userSpaceOnUse" style="mask-type:luminance"><path fill="#fff" d="M8 71c0-24.3 19.7-44 44-44h64c11.046 0 20 8.954 20 20v98c0 11.046-8.954 20-20 20H28c-11.046 0-20-8.954-20-20z"/></mask></svg>`,
    "maps.google.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 367"><path fill="#34a853" d="M70.585 271.865a371 371 0 0 1 28.911 42.642c7.374 13.982 10.448 23.463 15.837 40.31c3.305 9.308 6.292 12.086 12.714 12.086c6.998 0 10.173-4.726 12.626-12.035c5.094-15.91 9.091-28.052 15.397-39.525c12.374-22.15 27.75-41.833 42.858-60.75c4.09-5.354 30.534-36.545 42.439-61.156c0 0 14.632-27.035 14.632-64.792c0-35.318-14.43-59.813-14.43-59.813l-41.545 11.126l-25.23 66.451l-6.242 9.163l-1.248 1.66l-1.66 2.078l-2.914 3.319l-4.164 4.163l-22.467 18.304l-56.17 32.432z"/><path fill="#fbbc04" d="M12.612 188.892c13.709 31.313 40.145 58.839 58.031 82.995l95.001-112.534s-13.384 17.504-37.662 17.504c-27.043 0-48.89-21.595-48.89-48.825c0-18.673 11.234-31.501 11.234-31.501l-64.489 17.28z"/><path fill="#4285f4" d="M166.705 5.787c31.552 10.173 58.558 31.53 74.893 63.023l-75.925 90.478s11.234-13.06 11.234-31.617c0-27.864-23.463-48.68-48.81-48.68c-23.969 0-37.735 17.475-37.735 17.475v-57z"/><path fill="#1a73e8" d="M30.015 45.765C48.86 23.218 82.02 0 127.736 0c22.18 0 38.89 5.823 38.89 5.823L90.29 96.516H36.205z"/><path fill="#ea4335" d="M12.612 188.892S0 164.194 0 128.414c0-33.817 13.146-63.377 30.015-82.649l60.318 50.759z"/></svg>`,
    "photos.google.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><defs><radialGradient id="eh-photosgooglecom-SVGEG30kbZK" cx="223.589" cy="229.244" r="170.886" gradientTransform="matrix(.73143 0 0 .76142 -36.884 -43.78)" gradientUnits="userSpaceOnUse"><stop offset=".469" stop-color="#7acaff"/><stop offset=".828" stop-color="#00b054"/></radialGradient><radialGradient id="eh-photosgooglecom-SVG1x9xkeNY" cx="223.589" cy="229.244" r="170.886" gradientTransform="matrix(0 .73143 -.76142 0 299.78 -36.884)" gradientUnits="userSpaceOnUse"><stop offset=".545" stop-color="#fded1c"/><stop offset=".828" stop-color="#feca01"/></radialGradient><radialGradient id="eh-photosgooglecom-SVGK7M5xc0s" cx="223.589" cy="229.244" r="170.886" gradientTransform="matrix(-.73143 0 0 -.76142 292.884 299.78)" gradientUnits="userSpaceOnUse"><stop offset=".469" stop-color="#ff81d0"/><stop offset=".828" stop-color="#ff4041"/></radialGradient><radialGradient id="eh-photosgooglecom-SVGuAtGCePs" cx="223.589" cy="229.244" r="170.886" gradientTransform="matrix(0 -.73143 .76142 0 -43.78 292.884)" gradientUnits="userSpaceOnUse"><stop offset=".469" stop-color="#aaa7ff"/><stop offset=".828" stop-color="#2f89ff"/></radialGradient></defs><path fill="url(#eh-photosgooglecom-SVGEG30kbZK)" d="M58.222 192c0-35.328 28.672-64 64-64H128v122.222c0 3.218-2.633 5.778-5.778 5.778c-35.328 0-64-28.672-64-64"/><path fill="url(#eh-photosgooglecom-SVG1x9xkeNY)" d="M64 58.222c35.328 0 64 28.672 64 64V128H5.778C2.56 128 0 125.367 0 122.222c0-35.328 28.672-64 64-64"/><path fill="url(#eh-photosgooglecom-SVGK7M5xc0s)" d="M197.778 64c0 35.328-28.672 64-64 64H128V5.778C128 2.56 130.633 0 133.778 0c35.328 0 64 28.672 64 64"/><path fill="url(#eh-photosgooglecom-SVGuAtGCePs)" d="M192 197.778c-35.328 0-64-28.672-64-64V128h122.222c3.218 0 5.778 2.633 5.778 5.778c0 35.328-28.672 64-64 64"/></svg>`,
    "play.google.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 283"><path fill="#ea4335" d="M119.553 134.916L1.06 259.061a32.14 32.14 0 0 0 47.062 19.071l133.327-75.934z"/><path fill="#fbbc04" d="M239.37 113.814L181.715 80.79l-64.898 56.95l65.162 64.28l57.216-32.67a31.345 31.345 0 0 0 0-55.537z"/><path fill="#4285f4" d="M1.06 23.487A30.6 30.6 0 0 0 0 31.61v219.327a32.3 32.3 0 0 0 1.06 8.124l122.555-120.966z"/><path fill="#34a853" d="m120.436 141.274l61.278-60.483L48.564 4.503A32.85 32.85 0 0 0 32.051 0C17.644-.028 4.978 9.534 1.06 23.399z"/></svg>`,
    "keep.google.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 326"><defs><linearGradient id="eh-keepgooglecom-SVGSFuzrdRn" x1="71.83" x2="156.83" y1="148" y2="8" gradientUnits="userSpaceOnUse"><stop offset=".1" stop-color="#ffe921"/><stop offset=".48" stop-color="#fdd313"/><stop offset=".86" stop-color="#ffbe00"/></linearGradient><linearGradient id="eh-keepgooglecom-SVGHMZrMdqY" x1="96" x2="96" y1="140.04" y2="8" gradientUnits="userSpaceOnUse"><stop offset=".16" stop-color="#ffe921"/><stop offset=".64" stop-color="#fec700"/><stop offset=".96" stop-color="#ffbe00"/></linearGradient><linearGradient id="eh-keepgooglecom-SVGPFCCTc3o" x1="96" x2="96" y1="51.19" y2="142.89" gradientUnits="userSpaceOnUse"><stop offset=".11" stop-color="#ffb8dd" stop-opacity="0"/><stop offset=".68" stop-color="#ffb5e8"/></linearGradient><filter id="eh-keepgooglecom-SVG5GnBoe9J" width="203.2" height="235.2" x="-5.6" y="6.4" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_37487_16896" stdDeviation="28.8"/></filter><filter id="eh-keepgooglecom-SVGjLHLue4y" width="88" height="140" x="52" y="58" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_37487_16896" stdDeviation="6"/></filter></defs><mask id="eh-keepgooglecom-SVGBYXnUdIs" width="140" height="140" x="26" y="8" maskUnits="userSpaceOnUse" style="mask-type:alpha"><path fill="url(#eh-keepgooglecom-SVGSFuzrdRn)" d="M166 78c0 27.13-15.434 50.381-38 62c-9.591 4.938-20.47 8-32 8s-22.41-3.062-32-8c-22.566-11.619-38-34.87-38-62C26 39.34 57.34 8 96 8s70 31.34 70 70"/></mask><g mask="url(#eh-keepgooglecom-SVGBYXnUdIs)" transform="translate(-47.543 -14.629)scale(1.82857)"><circle cx="96" cy="78" r="70" fill="url(#eh-keepgooglecom-SVGHMZrMdqY)"/><g filter="url(#eh-keepgooglecom-SVG5GnBoe9J)"><path fill="#fdfd6d" d="M52 124c0-38.137 14.81-60 44-60s44 21.863 44 60c0 33.137-19.699 60-44 60s-44-26.863-44-60"/></g><g filter="url(#eh-keepgooglecom-SVGjLHLue4y)"><path fill="url(#eh-keepgooglecom-SVGPFCCTc3o)" d="M64 102c0-17.673 14.327-32 32-32s32 14.327 32 32v52c0 17.673-14.327 32-32 32s-32-14.327-32-32z"/></g><path fill="#fff" d="M78 127c0-7.18 5.82-13 13-13h10c7.18 0 13 5.82 13 13s-5.82 13-13 13H91c-7.18 0-13-5.82-13-13"/></g><g mask="url(#eh-keepgooglecom-SVGIRatfbNq)" transform="translate(-47.543 -14.629)scale(1.82857)"><path fill="#f6a100" d="M96 56c-18.4 0-32 14.4-32 33.6v62.8c0 19.2 13.6 33.6 32 33.6s32-14.4 32-33.6V89.6C128 70.4 114.4 56 96 56"/></g><mask id="eh-keepgooglecom-SVGIRatfbNq" width="80" height="46" x="56" y="140" maskUnits="userSpaceOnUse" style="mask-type:alpha"><path fill="#ffbe00" d="M56 140h80v46H56z"/></mask></svg>`,
    "sheets.google.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#34A853" d="M11.318 12.545H7.91v-1.909h3.41v1.91zM14.728 0v6h6zm1.363 10.636h-3.41v1.91h3.41zm0 3.273h-3.41v1.91h3.41zM20.727 6.5v15.864c0 .904-.732 1.636-1.636 1.636H4.909a1.636 1.636 0 0 1-1.636-1.636V1.636C3.273.732 4.005 0 4.909 0h9.318v6.5zm-3.273 2.773H6.545v7.909h10.91v-7.91zm-6.136 4.636H7.91v1.91h3.41v-1.91z"/></svg>`,
    "slides.google.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#FBBC04" d="M16.09 15.273H7.91v-4.637h8.18zm1.728-8.523h2.91v15.614c0 .904-.733 1.636-1.637 1.636H4.909a1.636 1.636 0 0 1-1.636-1.636V1.636C3.273.732 4.005 0 4.909 0h9.068v6.75zm-.363 2.523H6.545v7.363h10.91zm-2.728-5.979V6h6.001l-6-6v3.294z"/></svg>`,
    "translate.google.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.401 4.818h-9.927L10.927 0H1.599C.72 0 .002.719.002 1.599v16.275c0 .878.72 1.597 1.597 1.597h10L13.072 24H22.4c.878 0 1.597-.707 1.597-1.572V6.39c0-.865-.72-1.572-1.597-1.572zm-15.66 8.68c-2.07 0-3.75-1.68-3.75-3.75s1.68-3.75 3.75-3.75c1.012 0 1.86.375 2.512.976l-.99.952a2.2 2.2 0 0 0-1.522-.584c-1.305 0-2.363 1.08-2.363 2.409S5.436 12.16 6.74 12.16c1.507 0 2.13-1.08 2.19-1.808l-2.188-.002V9.066h3.51c.05.23.09.457.09.764c0 2.147-1.434 3.669-3.602 3.669zm16.757 8.93c0 .59-.492 1.072-1.097 1.072h-8.875l3.649-4.03h.005l-.74-2.302l.006-.005s.568-.488 1.277-1.24c.712.771 1.63 1.699 2.818 2.805l.771-.772c-1.272-1.154-2.204-2.07-2.89-2.805c.919-1.087 1.852-2.455 2.049-3.707h2.034v.002h.002v-.94h-4.532v-1.52h-1.471v1.52H14.3l-1.672-5.21l.006.022h9.767c.605 0 1.097.48 1.097 1.072zm-6.484-7.311c-.536.548-.943.873-.943.873l-.008.004l-1.46-4.548h4.764c-.307 1.084-.988 2.108-1.651 2.904c-1.176-1.392-1.18-1.844-1.18-1.844h-1.222s.05.678 1.7 2.61z"/></svg>`,
    "dropbox.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 218"><path fill="#0061ff" d="M63.995 0L0 40.771l63.995 40.772L128 40.771zM192 0l-64 40.775l64 40.775l64.001-40.775zM0 122.321l63.995 40.772L128 122.321L63.995 81.55zM192 81.55l-64 40.775l64 40.774l64-40.774zM64 176.771l64.005 40.772L192 176.771L128.005 136z"/></svg>`,
    "steampowered.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 259"><path fill="#ffffff" d="M127.779 0C60.42 0 5.24 52.412 0 119.014l68.724 28.674a35.8 35.8 0 0 1 20.426-6.366q1.023 0 2.02.056l30.566-44.71v-.626c0-26.903 21.69-48.796 48.353-48.796c26.662 0 48.352 21.893 48.352 48.796s-21.69 48.804-48.352 48.804c-.37 0-.73-.009-1.098-.018l-43.593 31.377c.028.582.046 1.163.046 1.735c0 20.204-16.283 36.636-36.294 36.636c-17.566 0-32.263-12.658-35.584-29.412L4.41 164.654c15.223 54.313 64.673 94.132 123.369 94.132c70.818 0 128.221-57.938 128.221-129.393C256 57.93 198.597 0 127.779 0M80.352 196.332l-15.749-6.568c2.787 5.867 7.621 10.775 14.033 13.47c13.857 5.83 29.836-.803 35.612-14.799a27.56 27.56 0 0 0 .046-21.035c-2.768-6.79-7.999-12.086-14.706-14.909c-6.67-2.795-13.811-2.694-20.085-.304l16.275 6.79c10.222 4.3 15.056 16.145 10.794 26.46c-4.253 10.314-15.998 15.195-26.22 10.895m121.957-100.29c0-17.925-14.457-32.52-32.217-32.52c-17.769 0-32.226 14.595-32.226 32.52s14.457 32.512 32.226 32.512c17.76 0 32.217-14.586 32.217-32.512m-56.37-.055c0-13.488 10.84-24.42 24.2-24.42c13.368 0 24.208 10.932 24.208 24.42s-10.84 24.421-24.209 24.421c-13.359 0-24.2-10.933-24.2-24.42"/></svg>`,
    "epicgames.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#ffffff" d="M3.537 0C2.165 0 1.66.506 1.66 1.879V18.44a4 4 0 0 0 .02.433c.031.3.037.59.316.92c.027.033.311.245.311.245c.153.075.258.13.43.2l8.335 3.491c.433.199.614.276.928.27h.002c.314.006.495-.071.928-.27l8.335-3.492c.172-.07.277-.124.43-.2c0 0 .284-.211.311-.243c.28-.33.285-.621.316-.92a4 4 0 0 0 .02-.434V1.879c0-1.373-.506-1.88-1.878-1.88zm13.366 3.11h.68c1.138 0 1.688.553 1.688 1.696v1.88h-1.374v-1.8c0-.369-.17-.54-.523-.54h-.235c-.367 0-.537.17-.537.539v5.81c0 .369.17.54.537.54h.262c.353 0 .523-.171.523-.54V8.619h1.373v2.143c0 1.144-.562 1.71-1.7 1.71h-.694c-1.138 0-1.7-.566-1.7-1.71V4.82c0-1.144.562-1.709 1.7-1.709zm-12.186.08h3.114v1.274H6.117v2.603h1.648v1.275H6.117v2.774h1.74v1.275h-3.14zm3.816 0h2.198c1.138 0 1.7.564 1.7 1.708v2.445c0 1.144-.562 1.71-1.7 1.71h-.799v3.338h-1.4zm4.53 0h1.4v9.201h-1.4zm-3.13 1.235v3.392h.575c.354 0 .523-.171.523-.54V4.965c0-.368-.17-.54-.523-.54zm-3.74 10.147a1.7 1.7 0 0 1 .591.108a1.8 1.8 0 0 1 .49.299l-.452.546a1.3 1.3 0 0 0-.308-.195a.9.9 0 0 0-.363-.068a.7.7 0 0 0-.28.06a.7.7 0 0 0-.224.163a.8.8 0 0 0-.151.243a.8.8 0 0 0-.056.299v.008a.9.9 0 0 0 .056.31a.7.7 0 0 0 .157.245a.7.7 0 0 0 .238.16a.8.8 0 0 0 .303.058a.8.8 0 0 0 .445-.116v-.339h-.548v-.565H7.37v1.255a2 2 0 0 1-.524.307a1.8 1.8 0 0 1-.683.123a1.6 1.6 0 0 1-.602-.107a1.5 1.5 0 0 1-.478-.3a1.4 1.4 0 0 1-.318-.455a1.4 1.4 0 0 1-.115-.58v-.008a1.4 1.4 0 0 1 .113-.57a1.5 1.5 0 0 1 .312-.46a1.4 1.4 0 0 1 .474-.309a1.6 1.6 0 0 1 .598-.111h.045zm11.963.008a2 2 0 0 1 .612.094a1.6 1.6 0 0 1 .507.277l-.386.546a1.6 1.6 0 0 0-.39-.205a1.2 1.2 0 0 0-.388-.07a.35.35 0 0 0-.208.052a.15.15 0 0 0-.07.127v.008a.16.16 0 0 0 .022.084a.2.2 0 0 0 .076.066a1 1 0 0 0 .147.06q.093.03.236.061a3 3 0 0 1 .43.122a1.3 1.3 0 0 1 .328.17a.7.7 0 0 1 .207.24a.74.74 0 0 1 .071.337v.008a.9.9 0 0 1-.081.382a.8.8 0 0 1-.229.285a1 1 0 0 1-.353.18a1.6 1.6 0 0 1-.46.061a2.2 2.2 0 0 1-.71-.116a1.7 1.7 0 0 1-.593-.346l.43-.514q.416.335.9.335a.46.46 0 0 0 .236-.05a.16.16 0 0 0 .082-.142v-.008a.15.15 0 0 0-.02-.077a.2.2 0 0 0-.073-.066a1 1 0 0 0-.143-.062a3 3 0 0 0-.233-.062a5 5 0 0 1-.413-.113a1.3 1.3 0 0 1-.331-.16a.7.7 0 0 1-.222-.243a.73.73 0 0 1-.082-.36v-.008a.9.9 0 0 1 .074-.359a.8.8 0 0 1 .214-.283a1 1 0 0 1 .34-.185a1.4 1.4 0 0 1 .448-.066zm-9.358.025h.742l1.183 2.81h-.825l-.203-.499H8.623l-.198.498h-.81zm2.197.02h.814l.663 1.08l.663-1.08h.814v2.79h-.766v-1.602l-.711 1.091h-.016l-.707-1.083v1.593h-.754zm3.469 0h2.235v.658h-1.473v.422h1.334v.61h-1.334v.442h1.493v.658h-2.255zm-5.3.897l-.315.793h.624zm-1.145 5.19h8.014l-4.09 1.348z"/></svg>`,
    "paypal.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 302"><path fill="#27346a" d="M217.168 23.507C203.234 7.625 178.046.816 145.823.816h-93.52A13.39 13.39 0 0 0 39.076 12.11L.136 259.077c-.774 4.87 2.997 9.28 7.933 9.28h57.736l14.5-91.971l-.45 2.88c1.033-6.501 6.593-11.296 13.177-11.296h27.436c53.898 0 96.101-21.892 108.429-85.221c.366-1.873.683-3.696.957-5.477q-2.334-1.236 0 0c3.671-23.407-.025-39.34-12.686-53.765"/><path fill="#27346a" d="M102.397 68.84a11.7 11.7 0 0 1 5.053-1.14h73.318c8.682 0 16.78.565 24.18 1.756a102 102 0 0 1 6.177 1.182a90 90 0 0 1 8.59 2.347c3.638 1.215 7.026 2.63 10.14 4.287c3.67-23.416-.026-39.34-12.687-53.765C203.226 7.625 178.046.816 145.823.816H52.295C45.71.816 40.108 5.61 39.076 12.11L.136 259.068c-.774 4.878 2.997 9.282 7.925 9.282h57.744L95.888 77.58a11.72 11.72 0 0 1 6.509-8.74"/><path fill="#2790c3" d="M228.897 82.749c-12.328 63.32-54.53 85.221-108.429 85.221H93.024c-6.584 0-12.145 4.795-13.168 11.296L61.817 293.621c-.674 4.262 2.622 8.124 6.934 8.124h48.67a11.71 11.71 0 0 0 11.563-9.88l.474-2.48l9.173-58.136l.591-3.213a11.71 11.71 0 0 1 11.562-9.88h7.284c47.147 0 84.064-19.154 94.852-74.55c4.503-23.15 2.173-42.478-9.739-56.054c-3.613-4.112-8.1-7.508-13.327-10.28c-.283 1.79-.59 3.604-.957 5.477"/><path fill="#1f264f" d="M216.952 72.128a90 90 0 0 0-5.818-1.49a110 110 0 0 0-6.177-1.174c-7.408-1.199-15.5-1.765-24.19-1.765h-73.309a11.6 11.6 0 0 0-5.053 1.149a11.68 11.68 0 0 0-6.51 8.74l-15.582 98.798l-.45 2.88c1.025-6.501 6.585-11.296 13.17-11.296h27.444c53.898 0 96.1-21.892 108.428-85.221c.367-1.873.675-3.688.958-5.477q-4.682-2.47-10.14-4.279a83 83 0 0 0-2.77-.865"/></svg>`,
    "apple.com": `<svg fill="#ffffff" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 315"><path d="M213.803 167.03c.442 47.58 41.74 63.413 42.197 63.615c-.35 1.116-6.599 22.563-21.757 44.716c-13.104 19.153-26.705 38.235-48.13 38.63c-21.05.388-27.82-12.483-51.888-12.483c-24.061 0-31.582 12.088-51.51 12.871c-20.68.783-36.428-20.71-49.64-39.793c-27-39.033-47.633-110.3-19.928-158.406c13.763-23.89 38.36-39.017 65.056-39.405c20.307-.387 39.475 13.662 51.889 13.662c12.406 0 35.699-16.895 60.186-14.414c10.25.427 39.026 4.14 57.503 31.186c-1.49.923-34.335 20.044-33.978 59.822M174.24 50.199c10.98-13.29 18.369-31.79 16.353-50.199c-15.826.636-34.962 10.546-46.314 23.828c-10.173 11.763-19.082 30.589-16.678 48.633c17.64 1.365 35.66-8.964 46.64-22.262"/></svg>`,
    "flipkart.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#2874F0" d="M3.833 1.333a1 1 0 0 0-.333.061V1c0-.551.449-1 1-1h14.667c.551 0 1 .449 1 1v.333zm17.334 2.334H2.833c-.551 0-1 .449-1 1V23c0 .551.449 1 1 1h7.3l1.098-5.645h-2.24c-.051 0-5.158-.241-5.158-.241l4.639-.327l-.078-.366l-1.978-.285l1.882-.158l-.124-.449l-3.075-.467s3.341-.373 3.392-.373h3.232l.247-1.331c.289-1.616.945-2.807 1.973-3.693c1.033-.892 2.344-1.332 3.937-1.332c.643 0 1.053.151 1.231.463c.118.186.201.516.279.859c.074.352.14.671.095.903c-.057.345-.461.465-1.197.465h-.253c-1.327 0-2.134.763-2.405 2.31l-.243 1.355h1.54c.574 0 .781.402.622 1.306c-.17.941-.539 1.36-1.111 1.36H14.9L13.804 24h7.362c.551 0 1-.449 1-1V4.667a1 1 0 0 0-.999-1M20.5 2.333A.334.334 0 0 0 20.167 2H3.833a.334.334 0 0 0-.333.333V3h17z"/></svg>`,
    "canva.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="#00C4CC" d="M16 0C7.161 0 0 7.161 0 16s7.161 16 16 16s16-7.161 16-16S24.839 0 16 0M9.281 10.24c1.005 0 1.787.733 1.875 1.599c.095.781-.229 1.464-1.093 1.875c-.459.229-.641.229-.735.093c-.047-.093 0-.181.093-.276c.824-.681.824-1.233.729-2.009c-.047-.505-.411-.824-.776-.824c-1.604 0-3.885 3.563-3.568 6.172c.141 1.005.735 2.193 2.011 2.193c.412 0 .871-.136 1.281-.317c.667-.355 1.068-.625 1.464-1.068c-.099-1.183.937-2.729 2.468-2.729c.688 0 1.235.276 1.281.781c.089.683-.505.776-.687.776s-.505-.047-.505-.229c-.041-.183.411-.093.369-.505c-.047-.276-.323-.364-.593-.364c-.964 0-1.511 1.328-1.375 2.145c.047.369.228.735.599.735c.271 0 .683-.412.817-1.005c.093-.412.459-.688.781-.688c.136 0 .224.047.271.229v.183c-.041.183-.183.735-.135.869c0 .095.047.229.228.229c.12 0 .579-.24 1.037-.615c.151-.787.333-1.729.333-1.807c.047-.323.183-.641.823-.641c.14 0 .229.047.276.229v.183l-.183.823c.595-.776 1.464-1.323 2.011-1.323c.229 0 .412.135.412.364c0 .136 0 .365-.095.595c-.181.5-.411 1.281-.547 1.963c0 .183.047.365.276.365s.912-.271 1.459-1.005l.011-.005c0-.089-.011-.177-.011-.265c0-.552.047-1.005.141-1.328c.093-.365.547-.683.823-.683c.135 0 .276.088.276.224c0 .047 0 .14-.047.183c-.183.599-.324 1.145-.324 1.692c0 .323.048.776.141 1.052c0 .047.041.093.088.093c.095 0 .735-.593 1.188-1.375c-.412-.271-.641-.729-.641-1.276c0-.963.6-1.464 1.147-1.464c.459 0 .823.319.823.959c0 .412-.136.871-.364 1.281h.135c.292.011.579-.109.776-.317a.4.4 0 0 1 .183-.156c.448-.568 1.104-.989 1.88-.989c.64 0 1.229.276 1.276.776c.093.687-.505.823-.688.823c-.181 0-.504-.047-.504-.229s.411-.093.369-.5c-.047-.276-.323-.369-.599-.369c-.912 0-1.505 1.187-1.371 2.151c.047.364.229.776.595.776c.276 0 .687-.412.869-1.005c.088-.364.459-.688.776-.688c.14 0 .229.047.276.229c0 .095 0 .276-.183.871c-.229.411-.229.64-.181.823c.041.364.224.64.411.776a1 1 0 0 1 .089.135c0 .095-.048.188-.183.188c-.047 0-.089 0-.136-.047c-.687-.276-.963-.735-1.052-1.193c-.276.323-.593.505-.963.505c-.595 0-1.183-.547-1.276-1.235a2.1 2.1 0 0 1 .099-.864c-.271.172-.563.271-.833.271h-.224c-.599.869-1.24 1.464-1.693 1.735a1.2 1.2 0 0 1-.505.14c-.088 0-.228-.047-.271-.14c-.129-.203-.208-.521-.26-.885c-.641.697-1.527 1.072-1.937 1.072c-.459 0-.729-.276-.776-.733v-.5c.135-1.005.505-1.604.505-1.787a.105.105 0 0 0-.095-.093c-.317 0-1.369 1.099-1.552 1.833l-.14.593c-.089.411-.5.687-.776.687c-.136 0-.229-.047-.271-.228v-.183l.057-.312c-.579.411-1.157.676-1.433.676c-.411 0-.64-.229-.681-.552c-.276.371-.595.552-1.005.552c-.475 0-.932-.323-1.151-.791c-.329.369-.699.739-1.136 1.02c-.64.412-1.369.729-2.24.729c-.776 0-1.463-.412-1.828-.776c-.552-.505-.869-1.281-.916-2.011c-.271-2.239 1.099-5.12 3.197-6.401c.505-.276 1.011-.457 1.511-.457zm13.026 4.391c-.135 0-.228.229-.228.452c0 .371.181.781.411 1.011a2.3 2.3 0 0 0 .141-.781c0-.452-.183-.681-.324-.681z"/></svg>`,
    "capcut.com": `<svg stroke-width="3" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M43.5 35.9L4.505 16.242v-1.383a3.717 3.717 0 0 1 3.722-3.728h21.998a3.717 3.717 0 0 1 3.722 3.728v1.695"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="m43.5 11.836l-39 19.66l.005 1.645a3.717 3.717 0 0 0 3.723 3.728h21.996a3.717 3.717 0 0 0 3.723-3.728v-1.948"/></svg>`,
    "proton.me": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#6D4AFF" d="M2.474 17.75V24h4.401v-5.979c0-.582.232-1.14.645-1.551a2.2 2.2 0 0 1 1.556-.643h4.513a7.96 7.96 0 0 0 5.612-2.318a7.9 7.9 0 0 0 2.325-5.595a7.9 7.9 0 0 0-2.325-5.596A7.96 7.96 0 0 0 13.587 0H2.474v7.812h4.401V4.129h6.416c.995 0 1.951.394 2.656 1.097c.704.7 1.1 1.653 1.101 2.646a3.74 3.74 0 0 1-1.101 2.648a3.77 3.77 0 0 1-2.656 1.097H8.627a6.16 6.16 0 0 0-4.352 1.795a6.13 6.13 0 0 0-1.801 4.338"/></svg>`,
    "protonvpn.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#66DEB1" d="m10.176 20.058l.858-1.28l6.513-9.838c.57-.86.026-2.014-1.005-2.131L.378 4.95l8.373 15.055a.84.84 0 0 0 1.424.052h.001zM23.586 7.14l-9.662 14.61c-1.036 1.567-3.38 1.478-4.293-.162l-.093-.168c.3-.01.594-.086.855-.235a1.85 1.85 0 0 0 .612-.57l.86-1.28l6.516-9.844c.46-.694.525-1.56.173-2.314a2.38 2.38 0 0 0-1.899-1.364L.493 3.956l-.476-.054C-.163 2.392 1.101.95 2.784 1.143l18.991 2.16c1.856.21 2.835 2.289 1.812 3.838z"/></svg>`,
    "brave.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 301"><defs><linearGradient id="eh-bravecom-SVGE5ozGNYt" x1="0%" x2="100.097%" y1="50.018%" y2="50.018%"><stop offset="0%" stop-color="#fff"/><stop offset="14.13%" stop-color="#fff" stop-opacity=".958"/><stop offset="100%" stop-color="#fff" stop-opacity=".7"/></linearGradient><linearGradient id="eh-bravecom-SVGXA4vbbdk" x1="-.039%" x2="100%" y1="49.982%" y2="49.982%"><stop offset="0%" stop-color="#f1f1f2"/><stop offset="9.191%" stop-color="#e4e5e6"/><stop offset="23.57%" stop-color="#d9dadb"/><stop offset="43.8%" stop-color="#d2d4d5"/><stop offset="100%" stop-color="#d0d2d3"/></linearGradient></defs><path fill="#f15a22" d="M256 97.1L246.7 72l6.4-14.4c.8-1.9.4-4-1-5.5l-17.5-17.7c-7.7-7.7-19.1-10.4-29.4-6.8l-4.9 1.7l-26.8-29l-45.3-.3h-.3L82.3.4L55.6 29.6l-4.8-1.7c-10.4-3.7-21.9-1-29.6 6.9l-17.8 18c-1.2 1.2-1.5 2.9-.9 4.4l6.7 15L0 97.3L6 120l27.2 103.3c3.1 11.9 10.3 22.3 20.4 29.5c0 0 33 23.3 65.5 44.4c2.9 1.9 5.9 3.2 9.1 3.2s6.2-1.3 9.1-3.2c36.6-24 65.5-44.5 65.5-44.5c10-7.2 17.2-17.6 20.3-29.5l27-103.3z"/><path fill="url(#eh-bravecom-SVGE5ozGNYt)" d="M34.5 227.7L0 99.5l10.1-25.1l-7-18.6l16.7-17c5.5-4.9 16.3-6.6 21.3-3.7l26.1 15l34 7.9l26.5-11l2.2 227.7c-.4 32.8 1.7 29.3-22.4 13.8L48 248.6c-6.4-6.1-11.3-13-13.5-20.9" opacity=".15"/><path fill="url(#eh-bravecom-SVGXA4vbbdk)" d="m202.2 252.246l-50.6 34.6c-14.1 7.7-20.9 15.3-22 11.6c-.9-2.9-.2-11.4-.5-24.6l-.6-222.7c.1-2.2 1.6-5.9 4.2-5.5l25.8 7.8l37.2-5.8l24.6-18.1c2.6-2 6.4-1.8 8.8.5l22 21c2 2.1 2.1 6.2.9 8.8l-6.1 11.3l10.1 26.1l-34.8 129.4c-5.4 16.1-13 20.3-19 25.6" opacity=".4"/><path fill="#fff" d="M134 184.801c-1.2-.5-2.5-.9-2.9-.9h-3.2c-.4 0-1.7.4-2.9.9l-13 5.4c-1.2.5-3.2 1.4-4.4 2l-19.6 10.2c-1.2.6-1.3 1.7-.2 2.5l17.3 12.2c1.1.8 2.8 2.1 3.8 3l7.7 6.6c1 .9 2.6 2.3 3.6 3.2l7.4 6.6c1 .9 2.6.9 3.6 0l7.6-6.6c1-.9 2.6-2.3 3.6-3.2l7.7-6.7c1-.9 2.7-2.2 3.8-3l17.3-12.3c1.1-.8 1-1.9-.2-2.5l-19.6-10c-1.2-.6-3.2-1.5-4.4-2z"/><path fill="#fff" d="M227.813 101.557c.4-1.3.4-1.8.4-1.8c0-1.3-.1-3.5-.3-4.8l-1-2.9c-.6-1.2-1.6-3.1-2.4-4.2l-11.3-16.7c-.7-1.1-2-2.8-2.9-3.9l-14.6-18.3c-.8-1-1.6-1.9-1.7-1.8h-.2s-1.1.2-2.4.4l-22.3 4.4c-1.3.3-3.4.7-4.7.9l-.4.1c-1.3.2-3.4.1-4.7-.3l-18.7-6c-1.3-.4-3.4-1-4.6-1.3c0 0-3.8-.9-6.9-.8c-3.1 0-6.9.8-6.9.8c-1.3.3-3.4.9-4.6 1.3l-18.7 6c-1.3.4-3.4.5-4.7.3l-.4-.1c-1.3-.2-3.4-.7-4.7-.9l-22.5-4.2c-1.3-.3-2.4-.4-2.4-.4h-.2c-.1 0-.9.8-1.7 1.8l-14.6 18.3c-.8 1-2.1 2.8-2.9 3.9l-11.3 16.7c-.7 1.1-1.8 3-2.4 4.2l-1 2.9c-.2 1.3-.4 3.5-.3 4.8c0 0 0 .4.4 1.8c.7 2.4 2.4 4.6 2.4 4.6c.8 1 2.3 2.7 3.2 3.6l33.1 35.2c.9 1 1.2 2.8.7 4l-6.9 16.3c-.5 1.2-.6 3.2-.1 4.5l1.9 5.1c1.6 4.3 4.3 8.1 7.9 11l6.7 5.4c1 .8 2.8 1.1 4 .5l21.2-10.1c1.2-.6 3-1.8 4-2.7l15.2-13.7c2.2-2 2.3-5.4.3-7.6l-31.9-21.5c-1.1-.7-1.5-2.3-.9-3.5l14-26.4c.6-1.2.7-3.1.2-4.3l-1.7-3.9c-.5-1.2-2-2.6-3.2-3.1l-41.1-15.4c-1.2-.5-1.2-1 .1-1.1l26.5-2.5c1.3-.1 3.4.1 4.7.4l23.6 6.6c1.3.4 2.1 1.7 1.9 3l-8.2 44.9c-.2 1.3-.2 3.1.1 4.1s1.6 1.9 2.9 2.2l16.4 3.5c1.3.3 3.4.3 4.7 0l15.3-3.5c1.3-.3 2.6-1.3 2.9-2.2s.4-2.8.1-4.1l-8.1-44.9c-.2-1.3.6-2.7 1.9-3l23.6-6.6c1.3-.4 3.4-.5 4.7-.4l26.5 2.5c1.3.1 1.4.6.1 1.1l-41.1 15.6c-1.2.5-2.7 1.8-3.2 3.1l-1.7 3.9c-.5 1.2-.5 3.2.2 4.3l14.1 26.4c.6 1.2.2 2.7-.9 3.5l-31.9 21.6c-2.1 2.1-1.9 5.6.3 7.6l15.2 13.7c1 .9 2.8 2.1 4 2.6l21.3 10.1c1.2.6 3 .3 4-.5l6.7-5.5c3.6-2.9 6.3-6.7 7.8-11l1.9-5.1c.5-1.2.4-3.3-.1-4.5l-6.9-16.3c-.5-1.2-.2-3 .7-4l33.1-35.2c.9-1 2.3-2.6 3.2-3.6c-.2-.3 1.6-2.5 2.2-4.9"/></svg>`,
    "vercel.com": `<svg fill="#ffffff" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 222"><path d="m128 0l128 221.705H0z"/></svg>`,
    "medium.com": `<svg fill="#ffffff" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 146"><path d="M72.2 0c39.877 0 72.2 32.549 72.2 72.696c0 40.148-32.326 72.694-72.2 72.694c-39.872 0-72.2-32.546-72.2-72.694C0 32.55 32.325 0 72.2 0m115.3 4.258c19.938 0 36.101 30.638 36.101 68.438h.003c0 37.791-16.163 68.438-36.1 68.438c-19.939 0-36.101-30.647-36.101-68.438c0-37.79 16.16-68.438 36.098-68.438m55.803 7.129c7.011 0 12.697 27.449 12.697 61.31c0 33.85-5.684 61.31-12.697 61.31s-12.694-27.452-12.694-61.31s5.684-61.31 12.694-61.31"/></svg>`,
    "quora.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#B92B27" d="M7.38.948A11.963 11.963 0 0 1 21.248 19.54l2.41 2.422c.732.736.21 1.99-.828 1.99l-10.71.01h-.324A11.963 11.963 0 0 1 7.382.95Zm7.322 4.428a7.172 7.172 0 1 0-5.488 13.252a7.172 7.172 0 0 0 5.489-13.252Z"/></svg>`,
    "tumblr.com": `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#ffffff" d="M14.563 24c-5.093 0-7.031-3.756-7.031-6.411V9.747H5.116V6.648c3.63-1.313 4.512-4.596 4.71-6.469C9.84.051 9.941 0 9.999 0h3.517v6.114h4.801v3.633h-4.82v7.47c.016 1.001.375 2.371 2.207 2.371h.09c.631-.02 1.486-.205 1.936-.419l1.156 3.425c-.436.636-2.4 1.374-4.156 1.404h-.178z"/></svg>`
  };

  const SEARCH_ENGINES = {
    google: {
      name: "Google",
      url: (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}`,
      placeholder: "Search Google...",
      svg: KNOWN_LOGOS["google.com"]
    },
    bing: {
      name: "Bing",
      url: (q) => `https://www.bing.com/search?q=${encodeURIComponent(q)}`,
      placeholder: "Search Bing...",
      svg: KNOWN_LOGOS["bing.com"]
    },
    duckduckgo: {
      name: "DuckDuckGo",
      url: (q) => `https://duckduckgo.com/?q=${encodeURIComponent(q)}`,
      placeholder: "Search DuckDuckGo...",
      svg: KNOWN_LOGOS["duckduckgo.com"]
    },
    youtube: {
      name: "YouTube",
      url: (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`,
      placeholder: "Search YouTube...",
      svg: KNOWN_LOGOS["youtube.com"]
    },
    github: {
      name: "GitHub",
      url: (q) => `https://github.com/search?q=${encodeURIComponent(q)}`,
      placeholder: "Search GitHub...",
      svg: KNOWN_LOGOS["github.com"]
    }
  };

  const QUOTES = [
    { type: "quote", text: "You have power over your mind — not outside events. Realize this, and you will find strength.", author: "Marcus Aurelius" },
    { type: "quote", text: "We suffer more often in imagination than in reality.", author: "Seneca" },
    { type: "quote", text: "It is not that we have a short time to live, but that we waste a lot of it.", author: "Seneca" },
    { type: "quote", text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
    { type: "quote", text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein" },
    { type: "quote", text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { type: "quote", text: "Focus is saying no to a hundred good ideas.", author: "Steve Jobs" },
    { type: "quote", text: "Do not pray for an easy life, pray for the strength to endure a difficult one.", author: "Bruce Lee" },
    { type: "quote", text: "Knowing is not enough, we must apply. Willing is not enough, we must do.", author: "Bruce Lee" },
    { type: "quote", text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
    { type: "quote", text: "An investment in knowledge pays the best interest.", author: "Benjamin Franklin" },
    { type: "quote", text: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
    { type: "quote", text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
    { type: "quote", text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Aristotle" },
    { type: "quote", text: "First say to yourself what you would be; and then do what you have to do.", author: "Epictetus" },
    { type: "quote", text: "Be the change that you wish to see in the world.", author: "Mahatma Gandhi" },
    { type: "quote", text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
    { type: "quote", text: "The best time to plant a tree was twenty years ago. The second best time is now.", author: "Proverb" },
    { type: "quote", text: "Do not wait to strike till the iron is hot; but make it hot by striking.", author: "William Butler Yeats" },
    { type: "quote", text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { type: "quote", text: "The only person you are destined to become is the person you decide to be.", author: "Ralph Waldo Emerson" },
    { type: "quote", text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { type: "quote", text: "Give me six hours to chop down a tree and I will spend the first four sharpening the axe.", author: "Abraham Lincoln" },
    { type: "quote", text: "I don’t care that they stole my idea; I care that they don’t have any of their own.", author: "Nikola Tesla" },
    { type: "quote", text: "Chains of habit are too light to be felt until they are too heavy to be broken.", author: "Warren Buffett" },
    { type: "quote", text: "You may encounter many defeats, but you must not be defeated.", author: "Maya Angelou" },
    { type: "quote", text: "Simplicity is about subtracting the obvious and adding the meaningful.", author: "John Maeda" },
    { type: "quote", text: "Action is the foundational key to all success.", author: "Pablo Picasso" },
    { type: "lesson", text: "Do the hardest important task in the first 90 minutes before checking messages.", author: "Daily Lesson" },
    { type: "lesson", text: "If a task takes less than two minutes, do it right now instead of putting it on a list.", author: "Daily Lesson" },
    { type: "lesson", text: "Consistency beats intensity: 30 focused minutes every day compounds faster than weekend marathons.", author: "Daily Lesson" },
    { type: "lesson", text: "Write things down to clear your mind — your brain is for having ideas, not holding them.", author: "Daily Lesson" },
    { type: "lesson", text: "Start ugly: a rough first version teaches you more in an hour than a week of planning.", author: "Daily Lesson" },
    { type: "lesson", text: "Guard your sleep, walks, and focus time — energy determines the quality of your work.", author: "Daily Lesson" },
    { type: "lesson", text: "Close distractions before relying on willpower; your environment beats motivation every time.", author: "Daily Lesson" },
    { type: "lesson", text: "Compare yourself only to who you were last month, not to someone else’s highlight reel.", author: "Daily Lesson" },
    { type: "lesson", text: "Learn to pause for 10 seconds before reacting — calm responses solve what anger escalates.", author: "Daily Lesson" },
    { type: "lesson", text: "One finished project is worth more than ten brilliant drafts sitting in a folder.", author: "Daily Lesson" },
    { type: "lesson", text: "Track where your time goes for one week; you can’t improve what you never measure.", author: "Daily Lesson" },
    { type: "lesson", text: "Ask clearly for what you need — most missed opportunities come from never asking.", author: "Daily Lesson" }
  ];

  const DEFAULT_STATE = {
    bgPreset: "obsidian",
    bgImage: "",
    bgBlur: 0,
    bgDim: 25,
    accent: "ice",
    clockStyle: "digital",
    clockFont: "modern",
    clockSize: 100,
    showClock: true,
    hour24: false,
    showSeconds: false,
    showDate: true,
    showGreeting: true,
    userName: "",
    showSearch: true,
    searchEngine: "google",
    showLinks: true,
    showLinkLabels: true,
    pinnedAppsLimit: 6,
    iconSource: "auto",
    showQuote: true,
    quoteMode: "all",
    quoteInterval: 15,
    customMessage: "",
    quoteIndex: Math.floor(Math.random() * QUOTES.length),
    showNotes: true,
    showTodo: true,
    notes: "",
    savedNotes: [],
    noteDraft: { id: null, title: "", content: "" },
    activeNotePageId: "",
    todos: [],
    showWeather: false,
    weatherCity: "",
    weatherUnit: "c",
    links: [
      { id: "l1", name: "YouTube", url: "https://www.youtube.com" },
      { id: "l2", name: "GitHub", url: "https://github.com" },
      { id: "l3", name: "Gmail", url: "https://mail.google.com" },
      { id: "l4", name: "Reddit", url: "https://www.reddit.com" },
      { id: "l5", name: "ChatGPT", url: "https://chatgpt.com" },
      { id: "l6", name: "Calendar", url: "https://calendar.google.com" }
    ]
  };

  function createBlankPage(indexNum = 1) {
    return {
      id: `n_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title: "",
      content: "",
      updatedAt: Date.now()
    };
  }

  function migrateState(loaded) {
    const merged = { ...structuredClone(DEFAULT_STATE), ...loaded };
    if (!Array.isArray(merged.savedNotes)) merged.savedNotes = [];

    // Migrate legacy single-note string into savedNotes cleanly
    if (typeof merged.notes === "string" && merged.notes.trim() && merged.savedNotes.length === 0) {
      merged.savedNotes.unshift({
        id: `n_${Date.now()}`,
        title: deriveNoteTitle("", merged.notes),
        content: merged.notes,
        updatedAt: Date.now()
      });
      merged.notes = "";
    }

    // Preserve any unsaved draft from previous version as its own page
    if (
      merged.noteDraft &&
      typeof merged.noteDraft === "object" &&
      !merged.noteDraft.id &&
      (String(merged.noteDraft.title || "").trim() || String(merged.noteDraft.content || "").trim())
    ) {
      merged.savedNotes.push({
        id: `n_${Date.now()}_d`,
        title: String(merged.noteDraft.title || "").trim(),
        content: String(merged.noteDraft.content || ""),
        updatedAt: Date.now()
      });
      merged.noteDraft = { id: null, title: "", content: "" };
    }

    if (merged.savedNotes.length === 0) {
      merged.savedNotes.push(createBlankPage(1));
    }

    if (!merged.activeNotePageId || !merged.savedNotes.some((n) => n.id === merged.activeNotePageId)) {
      merged.activeNotePageId = merged.savedNotes[0].id;
    }

    return merged;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      return migrateState(JSON.parse(raw));
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  let state = loadState();
  let editingLinkId = null;
  let renderedClockKey = "";
  let clockRafId = null;
  let statusFadeTimer = null;
  let previewDebounce = null;
  let activeNotesTab = "write";

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors (e.g., very large uploaded image)
    }
  }

  const $ = (id) => document.getElementById(id);

  const els = {
    stage: document.querySelector(".stage"),
    bgLayer: $("bg-layer"),
    bgUpscale: $("bg-upscale"),
    bgOverlay: $("bg-overlay"),
    wallpaperNote: $("wallpaper-note"),
    wallpaperNoteMain: $("wallpaper-note-main"),
    wallpaperNoteText: $("wallpaper-note-text"),
    wallpaperNoteClose: $("wallpaper-note-close"),
    wallpaperSharpenBlur: $("wallpaper-sharpen-blur"),
    wallpaperSharpenMix: $("wallpaper-sharpen-mix"),
    btnSettings: $("btn-settings"),
    btnSettingsClose: $("btn-settings-close"),
    drawerBackdrop: $("drawer-backdrop"),
    settingsDrawer: $("settings-drawer"),
    btnFocus: $("btn-focus"),
    focusEye: $("focus-icon-eye"),
    focusEyeOff: $("focus-icon-eye-off"),
    clockSection: $("clock-section"),
    clockDisplay: $("clock-display"),
    clockDate: $("clock-date"),
    greeting: $("greeting"),
    searchSection: $("search-section"),
    searchForm: $("search-form"),
    searchInput: $("search-input"),
    engineToggle: $("engine-toggle"),
    engineIcon: $("engine-icon"),
    engineMenu: $("engine-menu"),
    linksSection: $("links-section"),
    linksGrid: $("links-grid"),
    otherAppsMenu: $("other-apps-menu"),
    quoteSection: $("quote-section"),
    quoteBtn: $("quote-btn"),
    quoteText: $("quote-text"),
    quoteAuthor: $("quote-author"),
    // Notes
    btnNotesToggle: $("btn-notes-toggle"),
    notesPanel: $("notes-panel"),
    btnNotesClose: $("btn-notes-close"),
    btnNoteNew: $("btn-note-new"),
    btnNotePrev: $("btn-note-prev"),
    btnNoteNext: $("btn-note-next"),
    notePageIndicator: $("note-page-indicator"),
    tabNoteWrite: $("tab-note-write"),
    tabNoteSaved: $("tab-note-saved"),
    notesCount: $("notes-count"),
    notesWriteView: $("notes-write-view"),
    notesSavedView: $("notes-saved-view"),
    noteTitleInput: $("note-title-input"),
    btnNoteNumbered: $("btn-note-numbered"),
    btnNoteBullet: $("btn-note-bullet"),
    noteStatus: $("note-status"),
    notesTextarea: $("notes-textarea"),
    btnNoteDelete: $("btn-note-delete"),
    btnNoteSave: $("btn-note-save"),
    savedNotesList: $("saved-notes-list"),
    // Todo
    btnTodoToggle: $("btn-todo-toggle"),
    todoBadge: $("todo-badge"),
    todoPanel: $("todo-panel"),
    btnTodoClose: $("btn-todo-close"),
    btnTodoClear: $("btn-todo-clear"),
    todoForm: $("todo-form"),
    todoInput: $("todo-input"),
    todoList: $("todo-list"),
    // Weather
    weatherWidget: $("weather-widget"),
    weatherIcon: $("weather-icon"),
    weatherTemp: $("weather-temp"),
    weatherCity: $("weather-city"),
    // Settings inputs
    bgPresets: $("bg-presets"),
    bgImageUrl: $("bg-image-url"),
    bgImageStatus: $("bg-image-status"),
    btnApplyBgUrl: $("btn-apply-bg-url"),
    bgImageFile: $("bg-image-file"),
    btnClearBgImage: $("btn-clear-bg-image"),
    bgBlur: $("bg-blur"),
    bgBlurVal: $("bg-blur-val"),
    bgDim: $("bg-dim"),
    bgDimVal: $("bg-dim-val"),
    accentSwatches: $("accent-swatches"),
    clockStyleGrid: $("clock-style-grid"),
    optClockFont: $("opt-clock-font"),
    clockSize: $("clock-size"),
    clockSizeVal: $("clock-size-val"),
    optShowClock: $("opt-show-clock"),
    optHour24: $("opt-hour24"),
    optShowSeconds: $("opt-show-seconds"),
    optShowDate: $("opt-show-date"),
    optShowGreeting: $("opt-show-greeting"),
    optUserName: $("opt-user-name"),
    optShowSearch: $("opt-show-search"),
    optSearchEngine: $("opt-search-engine"),
    optShowLinks: $("opt-show-links"),
    optShowLinkLabels: $("opt-show-link-labels"),
    optPinnedLimit: $("opt-pinned-limit"),
    optIconSource: $("opt-icon-source"),
    optShowQuote: $("opt-show-quote"),
    optQuoteMode: $("opt-quote-mode"),
    optQuoteInterval: $("opt-quote-interval"),
    optCustomMessage: $("opt-custom-message"),
    optShowNotes: $("opt-show-notes"),
    optShowTodo: $("opt-show-todo"),
    optShowWeather: $("opt-show-weather"),
    optWeatherCity: $("opt-weather-city"),
    btnSaveWeather: $("btn-save-weather"),
    optWeatherUnit: $("opt-weather-unit"),
    btnAddLinkSettings: $("btn-add-link-settings"),
    settingsLinksList: $("settings-links-list"),
    btnExport: $("btn-export"),
    btnImportFile: $("btn-import-file"),
    btnReset: $("btn-reset"),
    // Link modal
    linkModalBackdrop: $("link-modal-backdrop"),
    linkModal: $("link-modal"),
    linkModalTitle: $("link-modal-title"),
    btnLinkModalClose: $("btn-link-modal-close"),
    linkNameInput: $("link-name-input"),
    linkUrlInput: $("link-url-input"),
    linkIconInput: $("link-icon-input"),
    linkIconPreview: $("link-icon-preview"),
    btnLinkDelete: $("btn-link-delete"),
    btnLinkCancel: $("btn-link-cancel")
  };

  function normalizeUrl(raw) {
    const trimmed = String(raw || "").trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  }

  function getHost(url) {
    try {
      return new URL(normalizeUrl(url)).hostname.replace(/^www\./, "").toLowerCase();
    } catch {
      return "";
    }
  }

  const NAME_LOGO_MAP = {
    // Google
    google: "google.com",
    youtube: "youtube.com",
    yt: "youtube.com",
    "youtube music": "youtube.com",
    gmail: "mail.google.com",
    mail: "mail.google.com",
    "google mail": "mail.google.com",
    calendar: "calendar.google.com",
    "google calendar": "calendar.google.com",
    drive: "drive.google.com",
    "google drive": "drive.google.com",
    docs: "docs.google.com",
    "google docs": "docs.google.com",
    sheets: "sheets.google.com",
    "google sheets": "sheets.google.com",
    slides: "slides.google.com",
    "google slides": "slides.google.com",
    maps: "maps.google.com",
    "google maps": "maps.google.com",
    meet: "meet.google.com",
    "google meet": "meet.google.com",
    photos: "photos.google.com",
    "google photos": "photos.google.com",
    play: "play.google.com",
    "google play": "play.google.com",
    "play store": "play.google.com",
    keep: "keep.google.com",
    "google keep": "keep.google.com",
    translate: "translate.google.com",
    "google translate": "translate.google.com",
    gemini: "gemini.google.com",
    "google gemini": "gemini.google.com",
    // AI
    chatgpt: "chatgpt.com",
    "chat gpt": "chatgpt.com",
    gpt: "chatgpt.com",
    openai: "openai.com",
    claude: "claude.ai",
    anthropic: "claude.ai",
    perplexity: "perplexity.ai",
    deepseek: "deepseek.com",
    // Social & messaging
    whatsapp: "whatsapp.com",
    "whatsapp web": "web.whatsapp.com",
    telegram: "telegram.org",
    "telegram web": "web.telegram.org",
    instagram: "instagram.com",
    insta: "instagram.com",
    linkedin: "linkedin.com",
    facebook: "facebook.com",
    fb: "facebook.com",
    x: "x.com",
    twitter: "twitter.com",
    threads: "threads.net",
    bluesky: "bsky.app",
    bsky: "bsky.app",
    snapchat: "snapchat.com",
    snap: "snapchat.com",
    reddit: "reddit.com",
    pinterest: "pinterest.com",
    tumblr: "tumblr.com",
    quora: "quora.com",
    medium: "medium.com",
    // Work & productivity
    notion: "notion.so",
    trello: "trello.com",
    slack: "slack.com",
    figma: "figma.com",
    zoom: "zoom.us",
    teams: "teams.microsoft.com",
    "microsoft teams": "teams.microsoft.com",
    outlook: "outlook.com",
    hotmail: "mail.live.com",
    onedrive: "onedrive.live.com",
    "microsoft onedrive": "onedrive.live.com",
    microsoft: "microsoft.com",
    canva: "canva.com",
    // Developer
    github: "github.com",
    stackoverflow: "stackoverflow.com",
    "stack overflow": "stackoverflow.com",
    vercel: "vercel.com",
    // Media, shopping & services
    spotify: "spotify.com",
    netflix: "netflix.com",
    twitch: "twitch.tv",
    discord: "discord.com",
    amazon: "amazon.com",
    "amazon.in": "amazon.in",
    flipkart: "flipkart.com",
    paypal: "paypal.com",
    apple: "apple.com",
    icloud: "apple.com",
    dropbox: "dropbox.com",
    steam: "steampowered.com",
    "epic games": "epicgames.com",
    epicgames: "epicgames.com",
    brave: "brave.com",
    proton: "proton.me",
    protonvpn: "protonvpn.com",
    "proton vpn": "protonvpn.com",
    capcut: "capcut.com",
    bing: "bing.com",
    duckduckgo: "duckduckgo.com",
    ddg: "duckduckgo.com"
  };

  const COMPACT_NAME_LOGO_MAP = Object.fromEntries(
    Object.entries(NAME_LOGO_MAP).map(([alias, host]) => [alias.replace(/[^a-z0-9]/g, ""), host])
  );

  const HOST_LOGO_ALIASES = {
    "youtu.be": "youtube.com",
    "fb.com": "facebook.com",
    "fb.me": "facebook.com",
    "wa.me": "whatsapp.com",
    "t.me": "telegram.org",
    "telegram.me": "telegram.org",
    "redd.it": "reddit.com",
    "instagr.am": "instagram.com",
    "hotmail.com": "outlook.com",
    "outlook.office.com": "outlook.com",
    "outlook.office365.com": "outlook.com",
    "amazon.co.uk": "amazon.com",
    "amazon.ca": "amazon.com",
    "amazon.de": "amazon.com",
    "amazon.com.au": "amazon.com",
    "amazon.co.jp": "amazon.com"
  };

  function findKnownLogoByName(name) {
    const clean = String(name || "").trim().toLowerCase().replace(/\s+/g, " ");
    if (!clean) return "";
    const compact = clean.replace(/[^a-z0-9]/g, "");
    const mappedHost = NAME_LOGO_MAP[clean] || COMPACT_NAME_LOGO_MAP[compact];
    if (mappedHost && KNOWN_LOGOS[mappedHost]) return KNOWN_LOGOS[mappedHost];
    // Direct brand match against root hosts, e.g. a link titled "ChatGPT." or "Youtube!"
    if (compact) {
      const directHost = Object.keys(KNOWN_LOGOS).find((host) => {
        if (host.split(".").length !== 2) return false;
        return host.split(".")[0].replace(/[^a-z0-9]/g, "") === compact;
      });
      if (directHost) return KNOWN_LOGOS[directHost];
    }
    return "";
  }

  function isRedirectOrSearchHost(host) {
    return (
      host === "bing.com" ||
      host === "sl.bing.net" ||
      host === "duckduckgo.com" ||
      host === "google.com"
    );
  }

  function findKnownLogo(host) {
    if (!host) return "";
    const cleanHost = String(host).toLowerCase().replace(/^www\./, "");
    if (KNOWN_LOGOS[cleanHost]) return KNOWN_LOGOS[cleanHost];
    const aliasedHost = HOST_LOGO_ALIASES[cleanHost];
    if (aliasedHost && KNOWN_LOGOS[aliasedHost]) return KNOWN_LOGOS[aliasedHost];
    if (/^google\.(?:co\.)?[a-z]{2,3}$/.test(cleanHost)) return KNOWN_LOGOS["google.com"];
    // Match subdomains like music.youtube.com -> youtube.com
    const parts = cleanHost.split(".");
    while (parts.length > 2) {
      parts.shift();
      const parent = parts.join(".");
      if (KNOWN_LOGOS[parent]) return KNOWN_LOGOS[parent];
      const parentAlias = HOST_LOGO_ALIASES[parent];
      if (parentAlias && KNOWN_LOGOS[parentAlias]) return KNOWN_LOGOS[parentAlias];
    }
    return "";
  }

  function deriveNoteTitle(title, content) {
    const t = String(title || "").trim();
    if (t) return t;
    const firstLine = String(content || "")
      .split(/\r?\n/)
      .map((l) => l.replace(/^\s*(?:\d+\.|[•\-*])\s+/, "").trim())
      .find(Boolean);
    if (!firstLine) return "Untitled note";
    return firstLine.length > 36 ? `${firstLine.slice(0, 36)}…` : firstLine;
  }

  function formatNoteTime(ts) {
    const d = new Date(ts);
    const now = new Date();
    const timeStr = d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
    if (d.toDateString() === now.toDateString()) return `Today, ${timeStr}`;
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    if (d.toDateString() === yesterday.toDateString()) return `Yesterday, ${timeStr}`;
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric" }) + `, ${timeStr}`;
  }

  function setBgImageStatus(message, kind = "") {
    if (!message) {
      els.bgImageStatus.textContent = "";
      els.bgImageStatus.className = "hint bg-image-status hidden";
      return;
    }
    els.bgImageStatus.textContent = message;
    els.bgImageStatus.className = `hint bg-image-status${kind ? ` bg-image-status--${kind}` : ""}`;
  }

  function getImageLoadErrorMessage(url) {
    const host = getHost(url);
    if (host === "sl.bing.net" || /bing\.com\/images/i.test(url)) {
      return "That’s a Bing share page link, not a direct image file. Open the image, right-click it → Copy image link (ending in .jpg/.png/.webp), or use Upload image.";
    }
    if (/images\.app\.goo\.gl|google\.com\/imgres|pin\.it|pinterest\./i.test(url)) {
      return "That’s a webpage/share link, not a direct image URL. Right-click the image → Copy image link, or use Upload image.";
    }
    if (/(^|\.)4kwallpapers\.com$/i.test(host)) {
      return "4kwallpapers.com blocks its images from loading on other pages (hotlink protection). Open the image → right-click → Save image as…, then click Upload image below.";
    }
    return "Couldn’t load an image from that URL. Use a direct image link (right-click → Copy image link) or click Upload image.";
  }

  // ---- Wallpaper loading, upscaling & quality feedback ----
  // A "Copy image link" from a gallery or image search often points at a tiny
  // preview (e.g. 640x376) or a hotlink-protected URL. We swap known preview
  // URLs for a larger copy when one exists, upscale low-res sources to the
  // screen's real pixel size with an unsharp mask, and tell the user when the
  // source is still too small or blocked.
  const WALLPAPER_TARGET_MAX = 4096; // cap for the upscaled canvas width (physical px)
  const WALLPAPER_UPSCALE_MIN = 1.25; // cover scale above which a source counts as low-res
  const WALLPAPER_SHARPEN_RADIUS = 2.6; // unsharp radius in physical pixels
  const wallpaperSourceCache = new Map(); // requested URL -> Promise<resolved source>

  const wallpaper = {
    token: 0,
    requestedUrl: "",
    imgUrl: "",
    img: null,
    srcW: 0,
    srcH: 0,
    targetW: 0,
    targetH: 0,
    targetKey: "",
    mode: "none", // none | loading | native | enhanced | failed
    upgradedFrom: "",
    upgradedFromSize: "",
    noteDismissedFor: ""
  };

  function isDataImageUrl(url) {
    return /^data:image\//i.test(url || "");
  }

  function isRemoteImageUrl(url) {
    return /^https?:\/\//i.test(url || "");
  }

  function getCurrentPresetCss() {
    const preset = BG_PRESETS.find((p) => p.id === state.bgPreset) || BG_PRESETS[0];
    return preset.css;
  }

  function formatImageSize(w, h) {
    return `${w}×${h}`;
  }

  function getWallpaperTarget() {
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    const vw = Math.max(1, window.innerWidth);
    const vh = Math.max(1, window.innerHeight);
    let w = Math.round(vw * dpr);
    let h = Math.round(vh * dpr);
    if (w > WALLPAPER_TARGET_MAX) {
      const ratio = WALLPAPER_TARGET_MAX / w;
      w = WALLPAPER_TARGET_MAX;
      h = Math.max(1, Math.round(h * ratio));
    }
    return { w, h, dpr };
  }

  // Larger copies derivable from common thumbnail / preview URL patterns
  function wallpaperUpgradeCandidates(url) {
    if (!isRemoteImageUrl(url)) return [];
    const out = [];
    const push = (candidate) => {
      if (candidate && candidate !== url && !out.includes(candidate)) out.push(candidate);
    };
    const thumbRe = /-(?:thumb|thumbnail)(\.(?:webp|jpe?g|png))(\?.*)?$/i;
    const mediumRe = /-medium(\.(?:webp|jpe?g|png))(\?.*)?$/i;
    const sizedRe = /-\d{2,4}x\d{2,4}(\.(?:webp|jpe?g|png))(\?.*)?$/i;

    // Gallery previews such as 4kwallpaperspro's "-thumb.webp" have a "-medium.webp"
    if (thumbRe.test(url)) {
      push(url.replace(thumbRe, "-medium$1$2"));
      push(url.replace(thumbRe, "-large$1$2"));
    } else if (mediumRe.test(url)) {
      push(url.replace(mediumRe, "-large$1$2"));
    }
    // WordPress / CDN resized copies: photo-1024x576.jpg -> photo.jpg
    if (sizedRe.test(url)) {
      push(url.replace(sizedRe, "$1$2"));
    }
    // Pinterest preview sizes -> original file
    if (/^https?:\/\/i\.pinimg\.com\/(?:236x|474x|564x|736x)\//i.test(url)) {
      push(url.replace(/^(https?:\/\/i\.pinimg\.com\/)(?:236x|474x|564x|736x)\//i, "$1originals/"));
    }
    return out;
  }

  function probeWallpaperImage(url) {
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.referrerPolicy = "no-referrer";
      img.onload = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          resolve({ ok: true, img, width: img.naturalWidth, height: img.naturalHeight, url });
        } else {
          resolve({ ok: false, url });
        }
      };
      img.onerror = () => resolve({ ok: false, url });
      img.src = url;
    });
  }

  function resolveWallpaperSource(url) {
    if (wallpaperSourceCache.has(url)) return wallpaperSourceCache.get(url);
    const task = (async () => {
      const candidates = wallpaperUpgradeCandidates(url);
      const [base, ...upgrades] = await Promise.all([
        probeWallpaperImage(url),
        ...candidates.map((candidate) => probeWallpaperImage(candidate))
      ]);

      let best = base.ok
        ? { ok: true, img: base.img, width: base.width, height: base.height, url }
        : null;
      for (const candidate of upgrades) {
        if (!candidate.ok) continue;
        const larger =
          !best ||
          (candidate.width > best.width * 1.1 &&
            candidate.width * candidate.height > best.width * best.height);
        if (larger) {
          best = { ok: true, img: candidate.img, width: candidate.width, height: candidate.height, url: candidate.url };
        }
      }
      if (!best) return { ok: false, url };
      if (best.url !== url) {
        return {
          ...best,
          upgradedFrom: url,
          baseWidth: base.ok ? base.width : 0,
          baseHeight: base.ok ? base.height : 0
        };
      }
      return best;
    })();
    if (wallpaperSourceCache.size >= 12) {
      const oldest = wallpaperSourceCache.keys().next().value;
      if (oldest !== undefined) wallpaperSourceCache.delete(oldest);
    }
    wallpaperSourceCache.set(url, task);
    return task;
  }

  function hideWallpaperCanvas() {
    const canvas = els.bgUpscale;
    if (!canvas || canvas.classList.contains("hidden")) return;
    canvas.classList.add("hidden");
    canvas.width = 1;
    canvas.height = 1;
  }

  function renderWallpaperCanvas(target, coverScale) {
    const img = wallpaper.img;
    const canvas = els.bgUpscale;
    if (!img || !canvas) return;

    // Cover-crop the source to the screen aspect (matches background-size: cover)
    const sourceAspect = img.naturalWidth / img.naturalHeight;
    const targetAspect = target.w / target.h;
    let cropW;
    let cropH;
    if (sourceAspect > targetAspect) {
      cropH = img.naturalHeight;
      cropW = cropH * targetAspect;
    } else {
      cropW = img.naturalWidth;
      cropH = cropW / targetAspect;
    }
    const sx = (img.naturalWidth - cropW) / 2;
    const sy = (img.naturalHeight - cropH) / 2;

    // Step through 2x upscales: cleaner edges than one large stretch
    let current = document.createElement("canvas");
    current.width = Math.max(1, Math.round(cropW));
    current.height = Math.max(1, Math.round(cropH));
    current.getContext("2d").drawImage(img, sx, sy, cropW, cropH, 0, 0, current.width, current.height);

    while (current.width * 2 < target.w) {
      const next = document.createElement("canvas");
      next.width = current.width * 2;
      next.height = Math.max(1, Math.round((next.width * target.h) / target.w));
      const nextCtx = next.getContext("2d");
      nextCtx.imageSmoothingEnabled = true;
      nextCtx.imageSmoothingQuality = "high";
      nextCtx.drawImage(current, 0, 0, next.width, next.height);
      current = next;
    }

    canvas.width = target.w;
    canvas.height = target.h;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(current, 0, 0, current.width, current.height, 0, 0, target.w, target.h);
    canvas.dataset.sourceSize = `${wallpaper.srcW}x${wallpaper.srcH}`;
    canvas.dataset.upscale = coverScale.toFixed(2);
    canvas.classList.remove("hidden");

    // Unsharp radius is defined in physical pixels; the SVG filter works in CSS px
    const radius = Math.min(3.2, Math.max(0.9, WALLPAPER_SHARPEN_RADIUS / target.dpr));
    if (els.wallpaperSharpenBlur) els.wallpaperSharpenBlur.setAttribute("stdDeviation", radius.toFixed(2));
    document.body.classList.add("has-upscale");
  }

  function renderWallpaperNote() {
    const note = els.wallpaperNote;
    if (!note) return;
    const requested = state.bgImage;
    const mode = wallpaper.mode;
    let text = "";
    if (requested && mode === "failed") {
      const host = getHost(requested);
      text = host ? `Wallpaper didn’t load from ${host}` : "Wallpaper didn’t load";
    } else if (requested && mode === "enhanced") {
      text = `Wallpaper is ${formatImageSize(wallpaper.srcW, wallpaper.srcH)} — upscaled for this screen`;
    }
    if (!text || wallpaper.noteDismissedFor === requested) {
      note.classList.add("hidden");
      return;
    }
    els.wallpaperNoteText.textContent = text;
    note.classList.remove("hidden");
  }

  function applyWallpaperArtifacts() {
    const mode = wallpaper.mode;
    if (mode === "enhanced") {
      const upgraded = wallpaper.upgradedFrom
        ? wallpaper.upgradedFromSize
          ? `, auto-upgraded from ${wallpaper.upgradedFromSize}`
          : ", auto-upgraded"
        : "";
      setBgImageStatus(
        `⚠ Source image is ${formatImageSize(wallpaper.srcW, wallpaper.srcH)}${upgraded} and had to be upscaled for this ${formatImageSize(wallpaper.targetW, wallpaper.targetH)} screen. For razor-sharp detail, upload the original image or paste a larger link.`,
        "warn"
      );
    } else if (mode === "native") {
      const dims = formatImageSize(wallpaper.srcW, wallpaper.srcH);
      if (wallpaper.upgradedFrom) {
        setBgImageStatus(`✓ Using a sharper ${dims} copy found automatically from your link.`, "ok");
      } else if (isDataImageUrl(state.bgImage)) {
        setBgImageStatus(`✓ Image uploaded (${dims}).`, "ok");
      } else {
        setBgImageStatus(`✓ Background image set (${dims}).`, "ok");
      }
    }
    renderWallpaperNote();
    updateWallpaperLayout();
  }

  function resetWallpaper() {
    wallpaper.token += 1;
    wallpaper.requestedUrl = "";
    wallpaper.imgUrl = "";
    wallpaper.img = null;
    wallpaper.srcW = 0;
    wallpaper.srcH = 0;
    wallpaper.targetW = 0;
    wallpaper.targetH = 0;
    wallpaper.targetKey = "";
    wallpaper.mode = "none";
    wallpaper.upgradedFrom = "";
    wallpaper.upgradedFromSize = "";
    hideWallpaperCanvas();
    document.body.classList.remove("has-upscale");
    renderWallpaperNote();
  }

  async function prepareWallpaper() {
    const requested = state.bgImage;
    if (!requested) {
      resetWallpaper();
      return;
    }
    const presetCss = getCurrentPresetCss();
    const target = getWallpaperTarget();
    const targetKey = `${target.w}x${target.h}@${target.dpr.toFixed(2)}`;

    // Same image at the same screen size: just refresh presentation (blur, note, status)
    const settled = wallpaper.mode === "native" || wallpaper.mode === "enhanced";
    if (settled && wallpaper.requestedUrl === requested && wallpaper.targetKey === targetKey && wallpaper.img) {
      applyWallpaperArtifacts();
      return;
    }

    // Same image, new screen size (e.g. window resize): keep the current
    // picture on screen while the cached source is re-rendered, so resizing
    // does not flash the raw thumbnail.
    const hasPrevious = wallpaper.requestedUrl === requested && Boolean(wallpaper.img);
    const token = ++wallpaper.token;
    wallpaper.requestedUrl = requested;
    wallpaper.targetKey = targetKey;
    wallpaper.targetW = target.w;
    wallpaper.targetH = target.h;
    wallpaper.mode = "loading";
    if (!hasPrevious) {
      wallpaper.img = null;
      wallpaper.srcW = 0;
      wallpaper.srcH = 0;
      wallpaper.upgradedFrom = "";
      wallpaper.upgradedFromSize = "";
      hideWallpaperCanvas();
      document.body.classList.remove("has-upscale");
      renderWallpaperNote();

      // Show the requested image right away while we check its real resolution
      // and look for a larger copy.
      els.bgLayer.style.backgroundImage = `url("${requested.replace(/"/g, '\\"')}"), ${presetCss}`;
      setBgImageStatus(isDataImageUrl(requested) ? "Preparing uploaded image…" : "Preparing wallpaper…");
    }

    const res = await resolveWallpaperSource(requested);
    if (token !== wallpaper.token || state.bgImage !== requested) return;

    if (!res.ok) {
      wallpaper.mode = "failed";
      wallpaper.img = null;
      wallpaper.srcW = 0;
      wallpaper.srcH = 0;
      wallpaper.upgradedFrom = "";
      wallpaper.upgradedFromSize = "";
      hideWallpaperCanvas();
      document.body.classList.remove("has-upscale");
      // Layer the preset gradient underneath so a broken URL never leaves a blank screen
      els.bgLayer.style.backgroundImage = presetCss;
      setBgImageStatus(getImageLoadErrorMessage(requested), "error");
      renderWallpaperNote();
      updateWallpaperLayout();
      return;
    }

    wallpaper.img = res.img;
    wallpaper.imgUrl = res.url;
    wallpaper.srcW = res.width;
    wallpaper.srcH = res.height;
    wallpaper.upgradedFrom = res.upgradedFrom || "";
    wallpaper.upgradedFromSize =
      res.upgradedFrom && res.baseWidth ? formatImageSize(res.baseWidth, res.baseHeight) : "";

    const coverScale = Math.max(target.w / res.width, target.h / res.height);
    if (coverScale > WALLPAPER_UPSCALE_MIN) {
      wallpaper.mode = "enhanced";
      renderWallpaperCanvas(target, coverScale);
      // The canvas paints the photo now; keep the preset gradient underneath as a safety net
      els.bgLayer.style.backgroundImage = presetCss;
    } else {
      wallpaper.mode = "native";
      hideWallpaperCanvas();
      document.body.classList.remove("has-upscale");
      els.bgLayer.style.backgroundImage = `url("${res.url.replace(/"/g, '\\"')}"), ${presetCss}`;
    }

    applyWallpaperArtifacts();
  }

  let bgApplySeq = 0;

  async function applyBackgroundUrl(rawUrl) {
    const trimmed = String(rawUrl || "").trim();
    if (!trimmed) {
      setBgImageStatus("Paste a direct image URL first.", "error");
      return;
    }
    const url = normalizeUrl(trimmed);
    const seq = ++bgApplySeq;
    setBgImageStatus("Checking image URL…");
    els.btnApplyBgUrl.disabled = true;
    wallpaperSourceCache.delete(url);
    const res = await resolveWallpaperSource(url);
    if (seq !== bgApplySeq) return;
    els.btnApplyBgUrl.disabled = false;
    if (!res.ok) {
      setBgImageStatus(getImageLoadErrorMessage(url), "error");
      return;
    }
    state.bgImage = url;
    els.bgImageUrl.value = url;
    wallpaper.noteDismissedFor = "";
    saveState();
    applyThemeAndBackground();
  }

  // ---- Theme & Background ----
  function applyThemeAndBackground() {
    const root = document.documentElement;
    const accentObj = ACCENTS.find((a) => a.id === state.accent) || ACCENTS[0];
    root.style.setProperty("--accent", accentObj.color);
    root.style.setProperty("--accent-soft", accentObj.soft);
    const fontObj = CLOCK_FONTS[state.clockFont] || CLOCK_FONTS.modern;
    root.style.setProperty("--clock-font", fontObj.family);
    root.style.setProperty("--clock-weight", fontObj.weight);
    root.style.setProperty("--clock-tracking", fontObj.tracking);
    root.style.setProperty("--clock-scale", String(state.clockSize / 100));
    root.style.setProperty("--bg-blur", `${state.bgBlur}px`);
    root.style.setProperty("--bg-dim", String(state.bgDim / 100));
    document.body.classList.toggle("no-bg-blur", state.bgBlur === 0);

    const preset = BG_PRESETS.find((p) => p.id === state.bgPreset) || BG_PRESETS[0];

    // Custom wallpaper: the dashboard docks into the upper-left corner
    document.body.classList.toggle("has-wallpaper", Boolean(state.bgImage));
    updateWallpaperLayout();

    if (state.bgImage) {
      els.btnClearBgImage.classList.remove("hidden");
      prepareWallpaper();
    } else {
      els.bgLayer.style.backgroundImage = preset.css;
      resetWallpaper();
      els.btnClearBgImage.classList.add("hidden");
    }

    els.bgBlurVal.textContent = `${state.bgBlur}px`;
    els.bgDimVal.textContent = `${state.bgDim}%`;
    els.clockSizeVal.textContent = `${state.clockSize}%`;

    els.bgPresets.querySelectorAll(".preset-card").forEach((btn) => {
      btn.classList.toggle("active", !state.bgImage && btn.dataset.preset === state.bgPreset);
    });
    els.accentSwatches.querySelectorAll(".swatch").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.accent === state.accent);
    });
    els.clockStyleGrid.querySelectorAll(".clock-style-card").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.clockStyle === state.clockStyle);
    });
  }

  // ---- Clocks (Digital, 4 Real Analogs, Flip, Stacked, Ring, Word, Glow) ----
  const ROMAN_NUMERALS = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  const WORD_ONES = ["twelve", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  const WORD_TEENS = ["ten", "eleven", "twelve", "thirteen", "fourteen", "quarter", "sixteen", "seventeen", "eighteen", "nineteen"];
  const WORD_TENS = ["", "", "twenty", "thirty", "forty", "fifty"];

  function numberToWords(n) {
    if (n < 10) return ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"][n];
    if (n < 20) return WORD_TEENS[n - 10];
    const tens = Math.floor(n / 10);
    const rem = n % 10;
    return rem ? `${WORD_TENS[tens]}-${numberToWords(rem)}` : WORD_TENS[tens];
  }

  function formatWordTime(hours24, minutes) {
    const h = hours24 % 12 || 12;
    const nextH = (hours24 + 1) % 12 || 12;
    if (minutes === 0) return `<strong>${WORD_ONES[h]}</strong> o’clock`;
    if (minutes === 15) return `quarter past <strong>${WORD_ONES[h]}</strong>`;
    if (minutes === 30) return `half past <strong>${WORD_ONES[h]}</strong>`;
    if (minutes === 45) return `quarter to <strong>${WORD_ONES[nextH]}</strong>`;
    if (minutes < 30) return `${numberToWords(minutes)} past <strong>${WORD_ONES[h]}</strong>`;
    return `${numberToWords(60 - minutes)} to <strong>${WORD_ONES[nextH]}</strong>`;
  }

  function buildAnalogClockMarkup(variant) {
    const isMinimal = variant === "analog-minimal";
    const isRoman = variant === "analog-roman";
    const isNumbers = variant === "analog-numbers";
    const ticks = [];

    if (isMinimal) {
      [0, 3, 6, 9].forEach((i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 100 + Math.sin(angle) * 80;
        const y1 = 100 - Math.cos(angle) * 80;
        const x2 = 100 + Math.sin(angle) * 90;
        const y2 = 100 - Math.cos(angle) * 90;
        ticks.push(`<line class="analog-tick analog-tick--major" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" />`);
      });
    } else {
      for (let i = 0; i < 60; i++) {
        const isMajor = i % 5 === 0;
        if (isNumbers && !isMajor) continue;
        const angle = (i * 6 * Math.PI) / 180;
        const rInner = isMajor ? (isRoman || isNumbers ? 83 : 76) : 85;
        const rOuter = 91;
        const x1 = 100 + Math.sin(angle) * rInner;
        const y1 = 100 - Math.cos(angle) * rInner;
        const x2 = 100 + Math.sin(angle) * rOuter;
        const y2 = 100 - Math.cos(angle) * rOuter;
        ticks.push(`<line class="analog-tick${isMajor ? " analog-tick--major" : ""}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" />`);
      }
    }

    const numerals = [];
    if (isRoman || isNumbers) {
      const r = 68;
      for (let i = 0; i < 12; i++) {
        const angle = (i * 30 * Math.PI) / 180;
        const x = 100 + Math.sin(angle) * r;
        const y = 100 - Math.cos(angle) * r;
        const label = isRoman ? ROMAN_NUMERALS[i] : i === 0 ? "12" : String(i);
        numerals.push(
          `<text class="analog-numeral${isRoman ? " analog-numeral--roman" : ""}" x="${x.toFixed(1)}" y="${y.toFixed(1)}">${label}</text>`
        );
      }
    }

    const modClass =
      isRoman ? " analog-clock--roman" : isNumbers ? " analog-clock--numbers" : isMinimal ? " analog-clock--minimal" : "";

    return `
      <div class="analog-clock${modClass}">
        <svg viewBox="0 0 200 200" aria-label="Analog clock">
          <circle class="analog-face-bg" cx="100" cy="100" r="96" />
          ${isRoman ? `<circle class="analog-bezel-inner" cx="100" cy="100" r="90" />` : ""}
          ${ticks.join("")}
          ${numerals.join("")}
          <line id="hand-hour" class="analog-hand-hour" x1="100" y1="108" x2="100" y2="52" />
          <line id="hand-minute" class="analog-hand-minute" x1="100" y1="112" x2="100" y2="31" />
          ${state.showSeconds ? `<line id="hand-second" class="analog-hand-second" x1="100" y1="118" x2="100" y2="24" />` : ""}
          <circle class="analog-center-cap" cx="100" cy="100" r="4.8" />
          <circle class="analog-center-pin" cx="100" cy="100" r="2.6" />
        </svg>
      </div>`;
  }

  function ensureClockStructure() {
    const key = `${state.clockStyle}|${state.showSeconds}|${state.hour24}`;
    if (renderedClockKey === key) return;
    renderedClockKey = key;

    const style = state.clockStyle;
    if (style.startsWith("analog-")) {
      els.clockDisplay.innerHTML = buildAnalogClockMarkup(style);
    } else if (style === "flip") {
      els.clockDisplay.innerHTML = `
        <div class="flip-clock">
          <div class="flip-card">
            <span id="flip-hh">00</span>
            ${!state.hour24 ? `<span id="flip-ampm" class="flip-meridiem">AM</span>` : ""}
          </div>
          <span class="flip-sep">:</span>
          <div class="flip-card"><span id="flip-mm">00</span></div>
          ${state.showSeconds ? `<div class="flip-card flip-card--sec"><span id="flip-ss">00</span></div>` : ""}
        </div>`;
    } else if (style === "stacked") {
      els.clockDisplay.innerHTML = `
        <div class="stacked-clock">
          <div id="stacked-hh" class="stacked-hours">00</div>
          <div id="stacked-mm" class="stacked-minutes">00</div>
          <div id="stacked-meta" class="stacked-meta"></div>
        </div>`;
    } else if (style === "ring") {
      const circ = 2 * Math.PI * 90;
      els.clockDisplay.innerHTML = `
        <div class="ring-clock">
          <svg viewBox="0 0 200 200">
            <circle class="ring-track" cx="100" cy="100" r="90" />
            <circle id="ring-progress" class="ring-progress" cx="100" cy="100" r="90" stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${circ.toFixed(2)}" />
          </svg>
          <div class="ring-inner-text">
            <div id="ring-time" class="ring-time">00:00</div>
            <div id="ring-sub" class="ring-sub"></div>
          </div>
        </div>`;
    } else if (style === "word") {
      els.clockDisplay.innerHTML = `<div id="word-clock" class="word-clock"></div>`;
    } else {
      const neonClass = style === "neon" ? " clock-time--neon" : "";
      els.clockDisplay.innerHTML = `<div id="clock-time" class="clock-time${neonClass}">00:00</div>`;
    }
  }

  function updateClockHandsAndValues(now) {
    const hours24 = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ms = now.getMilliseconds();
    const hDisplay = state.hour24 ? String(hours24).padStart(2, "0") : String(hours24 % 12 || 12);
    const mStr = String(minutes).padStart(2, "0");
    const sStr = String(seconds).padStart(2, "0");
    const meridiem = hours24 >= 12 ? "PM" : "AM";
    const style = state.clockStyle;

    if (style.startsWith("analog-")) {
      const secAngle = (seconds + ms / 1000) * 6;
      const minAngle = (minutes + seconds / 60) * 6;
      const hourAngle = ((hours24 % 12) + minutes / 60 + seconds / 3600) * 30;
      const hEl = $("hand-hour");
      const mEl = $("hand-minute");
      const sEl = $("hand-second");
      if (hEl) hEl.setAttribute("transform", `rotate(${hourAngle.toFixed(2)} 100 100)`);
      if (mEl) mEl.setAttribute("transform", `rotate(${minAngle.toFixed(2)} 100 100)`);
      if (sEl) sEl.setAttribute("transform", `rotate(${secAngle.toFixed(2)} 100 100)`);
      return;
    }

    if (style === "flip") {
      const hh = $("flip-hh");
      const mm = $("flip-mm");
      const ss = $("flip-ss");
      const ap = $("flip-ampm");
      if (hh) hh.textContent = state.hour24 ? hDisplay : hDisplay.padStart(2, "0");
      if (mm) mm.textContent = mStr;
      if (ss) ss.textContent = sStr;
      if (ap) ap.textContent = meridiem;
      return;
    }

    if (style === "stacked") {
      const hh = $("stacked-hh");
      const mm = $("stacked-mm");
      const meta = $("stacked-meta");
      if (hh) hh.textContent = hDisplay.padStart(2, "0");
      if (mm) mm.textContent = mStr;
      if (meta) {
        const parts = [];
        if (state.showSeconds) parts.push(sStr);
        if (!state.hour24) parts.push(meridiem);
        meta.textContent = parts.join(" · ");
      }
      return;
    }

    if (style === "ring") {
      const circ = 2 * Math.PI * 90;
      const progress = state.showSeconds ? (seconds + ms / 1000) / 60 : (minutes + seconds / 60) / 60;
      const ringEl = $("ring-progress");
      const tEl = $("ring-time");
      const subEl = $("ring-sub");
      if (ringEl) ringEl.setAttribute("stroke-dashoffset", String((circ * (1 - progress)).toFixed(2)));
      if (tEl) tEl.textContent = `${hDisplay}:${mStr}`;
      if (subEl) {
        const parts = [];
        if (state.showSeconds) parts.push(`${sStr}s`);
        if (!state.hour24) parts.push(meridiem);
        subEl.textContent = parts.join(" · ") || "NOW";
      }
      return;
    }

    if (style === "word") {
      const wEl = $("word-clock");
      if (wEl) wEl.innerHTML = formatWordTime(hours24, minutes);
      return;
    }

    const timeEl = $("clock-time");
    if (timeEl) {
      timeEl.textContent = state.showSeconds ? `${hDisplay}:${mStr}:${sStr}` : `${hDisplay}:${mStr}`;
    }
  }

  function updateClock() {
    ensureClockStructure();
    const now = new Date();
    updateClockHandsAndValues(now);

    els.clockDate.textContent = now.toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric"
    });

    const hours = now.getHours();
    let partOfDay = "Good evening";
    if (hours < 5) partOfDay = "Still awake";
    else if (hours < 12) partOfDay = "Good morning";
    else if (hours < 17) partOfDay = "Good afternoon";
    else if (hours >= 22) partOfDay = "Good night";

    const name = state.userName.trim();
    els.greeting.textContent = name ? `${partOfDay}, ${name}` : partOfDay;
  }

  function startOrStopSmoothClockLoop() {
    if (clockRafId) {
      cancelAnimationFrame(clockRafId);
      clockRafId = null;
    }
    const needsSmooth =
      state.showClock &&
      state.showSeconds &&
      (state.clockStyle.startsWith("analog-") || state.clockStyle === "ring");
    if (!needsSmooth) return;

    const tick = () => {
      if (!document.hidden) updateClockHandsAndValues(new Date());
      clockRafId = requestAnimationFrame(tick);
    };
    clockRafId = requestAnimationFrame(tick);
  }

  // ---- Search ----
  function renderEngineUI() {
    const engine = SEARCH_ENGINES[state.searchEngine] || SEARCH_ENGINES.google;
    els.engineIcon.innerHTML = `<span class="engine-icon-wrap">${engine.svg}</span>`;
    els.searchInput.placeholder = engine.placeholder;
    els.engineMenu.innerHTML = "";

    Object.entries(SEARCH_ENGINES).forEach(([key, eng]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `engine-option${key === state.searchEngine ? " active" : ""}`;
      btn.innerHTML = `<span class="engine-icon-wrap">${eng.svg}</span><span>${eng.name}</span>`;
      btn.addEventListener("click", () => {
        state.searchEngine = key;
        els.optSearchEngine.value = key;
        saveState();
        renderEngineUI();
        els.engineMenu.classList.add("hidden");
        els.searchInput.focus();
      });
      els.engineMenu.appendChild(btn);
    });
  }

  // ---- Quick Links & Real Favicon / Brand Logos ----
  function fillLinkIconElement(iconWrap, { name, url, icon }) {
    iconWrap.className = "link-icon";
    iconWrap.innerHTML = "";

    const host = getHost(url);
    const nameSvg = findKnownLogoByName(name);
    const hostSvg = findKnownLogo(host);
    // If a link points to a search/share redirector (e.g. bing.com) but is named "Whatsapp" / "Spotify",
    // use the app's real logo instead of showing Bing's logo by mistake.
    const cleanName = String(name || "").trim().toLowerCase();
    const isNamedAfterSearchHost =
      cleanName === "bing" || cleanName === "google" || cleanName === "duckduckgo";
    const knownSvg =
      isRedirectOrSearchHost(host) && nameSvg && !isNamedAfterSearchHost
        ? nameSvg
        : hostSvg || nameSvg;
    const customIcon = String(icon || "").trim();

    const applyFallback = () => {
      iconWrap.className = "link-icon link-icon--brand";
      if (knownSvg) {
        iconWrap.innerHTML = knownSvg;
      } else {
        iconWrap.textContent = (name || host || "?").charAt(0).toUpperCase();
      }
    };

    const loadFaviconImage = (srcList) => {
      if (!host && !customIcon) {
        applyFallback();
        return;
      }
      let idx = 0;
      const img = document.createElement("img");
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.referrerPolicy = "no-referrer";
      img.addEventListener("error", () => {
        idx += 1;
        if (idx < srcList.length) {
          img.src = srcList[idx];
        } else {
          applyFallback();
        }
      });
      img.addEventListener("load", () => {
        // Guard against tiny 0px broken responses
        if (img.naturalWidth === 0) {
          img.dispatchEvent(new Event("error"));
        }
      });
      iconWrap.classList.add("link-icon--favicon");
      iconWrap.appendChild(img);
      img.src = srcList[0];
    };

    if (customIcon) {
      loadFaviconImage([normalizeUrl(customIcon)]);
      return;
    }

    if (state.iconSource === "auto" && knownSvg) {
      iconWrap.classList.add("link-icon--brand");
      iconWrap.innerHTML = knownSvg;
      return;
    }

    // Even in live favicon mode, if the link URL is a Bing/share redirector named after a specific app,
    // prefer that app's real brand SVG so it doesn't show the wrong site's favicon.
    if (isRedirectOrSearchHost(host) && nameSvg && !isNamedAfterSearchHost) {
      iconWrap.classList.add("link-icon--brand");
      iconWrap.innerHTML = nameSvg;
      return;
    }

    if (!host) {
      applyFallback();
      return;
    }

    const googleFavicon = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=128`;
    const ddgFavicon = `https://icons.duckduckgo.com/ip3/${encodeURIComponent(host)}.ico`;
    loadFaviconImage([googleFavicon, ddgFavicon]);
  }

  function updateLinkModalPreview() {
    els.linkIconPreview.className = "link-icon link-icon-preview";
    fillLinkIconElement(els.linkIconPreview, {
      name: els.linkNameInput.value.trim(),
      url: els.linkUrlInput.value.trim(),
      icon: els.linkIconInput.value.trim()
    });
    els.linkIconPreview.classList.add("link-icon-preview");
  }

  function createLinkTileElement(link) {
    const tile = document.createElement("a");
    tile.href = link.url;
    tile.className = `link-tile${state.showLinkLabels ? "" : " no-labels"}`;
    tile.title = link.name;

    const iconWrap = document.createElement("div");
    fillLinkIconElement(iconWrap, link);
    tile.appendChild(iconWrap);

    if (state.showLinkLabels) {
      const label = document.createElement("span");
      label.className = "link-label";
      label.textContent = link.name;
      tile.appendChild(label);
    }

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "link-edit-btn";
    editBtn.title = "Edit link";
    editBtn.setAttribute("aria-label", `Edit ${link.name}`);
    editBtn.textContent = "⋯";
    editBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (els.otherAppsMenu) els.otherAppsMenu.classList.add("hidden");
      openLinkModal(link.id);
    });
    tile.appendChild(editBtn);

    return tile;
  }

  function createAddLinkTile() {
    const addTile = document.createElement("button");
    addTile.type = "button";
    addTile.className = `link-tile link-add-tile${state.showLinkLabels ? "" : " no-labels"}`;
    addTile.title = "Add quick link";
    addTile.setAttribute("aria-label", "Add quick link");

    const addIcon = document.createElement("div");
    addIcon.className = "link-icon";
    addIcon.textContent = "+";
    addTile.appendChild(addIcon);

    if (state.showLinkLabels) {
      const addLabel = document.createElement("span");
      addLabel.className = "link-label";
      addLabel.textContent = "Add";
      addTile.appendChild(addLabel);
    }

    addTile.addEventListener("click", () => {
      if (els.otherAppsMenu) els.otherAppsMenu.classList.add("hidden");
      openLinkModal(null);
    });
    return addTile;
  }

  function renderLinks() {
    els.linksGrid.innerHTML = "";
    const limit = Number(state.pinnedAppsLimit) || 0;
    const hasOverflow = limit > 0 && state.links.length > limit;
    const pinnedLinks = hasOverflow ? state.links.slice(0, limit) : state.links;
    const overflowLinks = hasOverflow ? state.links.slice(limit) : [];

    pinnedLinks.forEach((link) => {
      els.linksGrid.appendChild(createLinkTileElement(link));
    });

    if (hasOverflow) {
      const otherTile = document.createElement("button");
      otherTile.type = "button";
      otherTile.className = `link-tile link-other-tile${state.showLinkLabels ? "" : " no-labels"}`;
      otherTile.title = `Other apps (${overflowLinks.length})`;
      otherTile.setAttribute("aria-label", `Other apps (${overflowLinks.length})`);

      const iconWrap = document.createElement("div");
      iconWrap.className = "link-icon";
      iconWrap.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
        '<rect x="3" y="3" width="7" height="7" rx="1.5"></rect>' +
        '<rect x="14" y="3" width="7" height="7" rx="1.5"></rect>' +
        '<rect x="3" y="14" width="7" height="7" rx="1.5"></rect>' +
        '<rect x="14" y="14" width="7" height="7" rx="1.5"></rect>' +
        "</svg>";
      otherTile.appendChild(iconWrap);

      const badge = document.createElement("span");
      badge.className = "link-other-badge";
      badge.textContent = `+${overflowLinks.length}`;
      otherTile.appendChild(badge);

      if (state.showLinkLabels) {
        const label = document.createElement("span");
        label.className = "link-label";
        label.textContent = "Other apps";
        otherTile.appendChild(label);
      }

      otherTile.addEventListener("click", (e) => {
        e.stopPropagation();
        if (els.otherAppsMenu) els.otherAppsMenu.classList.toggle("hidden");
      });
      els.linksGrid.appendChild(otherTile);

      if (els.otherAppsMenu) {
        els.otherAppsMenu.innerHTML = "";
        const header = document.createElement("div");
        header.className = "other-apps-header";
        header.innerHTML = `<span>Other apps</span><span>${overflowLinks.length}</span>`;
        els.otherAppsMenu.appendChild(header);

        const grid = document.createElement("div");
        grid.className = "other-apps-grid";
        overflowLinks.forEach((link) => {
          grid.appendChild(createLinkTileElement(link));
        });
        grid.appendChild(createAddLinkTile());
        els.otherAppsMenu.appendChild(grid);
      }
    } else {
      if (els.otherAppsMenu) {
        els.otherAppsMenu.classList.add("hidden");
        els.otherAppsMenu.innerHTML = "";
      }
      els.linksGrid.appendChild(createAddLinkTile());
    }

    renderSettingsLinks();
    updateWallpaperLayout();
  }

  function renderSettingsLinks() {
    els.settingsLinksList.innerHTML = "";
    state.links.forEach((link) => {
      const row = document.createElement("div");
      row.className = "settings-link-row";

      const meta = document.createElement("div");
      meta.className = "settings-link-meta";
      const nameEl = document.createElement("div");
      nameEl.className = "settings-link-name";
      nameEl.textContent = link.name;
      const urlEl = document.createElement("div");
      urlEl.className = "settings-link-url";
      urlEl.textContent = getHost(link.url) || link.url;
      meta.append(nameEl, urlEl);

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn-small";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => openLinkModal(link.id));

      row.append(meta, editBtn);
      els.settingsLinksList.appendChild(row);
    });
  }

  // ---- Quotes ----
  let quoteTimer = null;
  let quoteHovered = false;
  let quoteFadeTimer = null;

  function getFilteredQuotes() {
    if (state.quoteMode === "quote") return QUOTES.filter((q) => q.type === "quote");
    if (state.quoteMode === "lesson") return QUOTES.filter((q) => q.type === "lesson");
    return QUOTES;
  }

  function renderQuote(animate = false) {
    const custom = state.customMessage.trim();
    const applyText = () => {
      if (custom) {
        els.quoteText.textContent = custom;
        els.quoteAuthor.textContent = "";
        updateWallpaperLayout();
        return;
      }
      const pool = getFilteredQuotes();
      const idx = Math.abs(state.quoteIndex) % pool.length;
      const q = pool[idx];
      els.quoteText.textContent = q.type === "lesson" ? q.text : `“${q.text}”`;
      els.quoteAuthor.textContent = `— ${q.author}`;
      updateWallpaperLayout();
    };

    if (!animate) {
      applyText();
      return;
    }

    clearTimeout(quoteFadeTimer);
    els.quoteBtn.classList.add("is-fading");
    quoteFadeTimer = setTimeout(() => {
      applyText();
      els.quoteBtn.classList.remove("is-fading");
    }, 420);
  }

  function nextQuote(animate = true) {
    if (state.customMessage.trim() || !state.showQuote) return;
    const pool = getFilteredQuotes();
    if (pool.length <= 1) return;
    const current = Math.abs(state.quoteIndex) % pool.length;
    let next = Math.floor(Math.random() * pool.length);
    if (next === current) next = (current + 1) % pool.length;
    state.quoteIndex = next;
    saveState();
    renderQuote(animate);
  }

  function restartQuoteRotation() {
    clearInterval(quoteTimer);
    quoteTimer = null;
    const seconds = Number(state.quoteInterval);
    if (!state.showQuote || state.customMessage.trim() || !seconds || seconds <= 0) return;
    quoteTimer = setInterval(() => {
      if (!quoteHovered && !document.hidden) nextQuote(true);
    }, seconds * 1000);
  }

  // ---- Multi-Page Notes (each page holds its own independent note) ----
  function getActiveNotePageIndex() {
    if (!state.savedNotes.length) {
      state.savedNotes.push(createBlankPage(1));
    }
    let idx = state.savedNotes.findIndex((n) => n.id === state.activeNotePageId);
    if (idx === -1) {
      idx = 0;
      state.activeNotePageId = state.savedNotes[0].id;
    }
    return idx;
  }

  function getActiveNotePage() {
    return state.savedNotes[getActiveNotePageIndex()];
  }

  function flashNoteStatus(msg) {
    clearTimeout(statusFadeTimer);
    els.noteStatus.textContent = msg;
    statusFadeTimer = setTimeout(() => {
      els.noteStatus.textContent = "";
    }, 2200);
  }

  function setNotesTab(tab) {
    activeNotesTab = tab;
    const isWrite = tab === "write";
    els.tabNoteWrite.classList.toggle("active", isWrite);
    els.tabNoteWrite.setAttribute("aria-selected", String(isWrite));
    els.tabNoteSaved.classList.toggle("active", !isWrite);
    els.tabNoteSaved.setAttribute("aria-selected", String(!isWrite));
    els.notesWriteView.classList.toggle("hidden", !isWrite);
    els.notesSavedView.classList.toggle("hidden", isWrite);
    if (isWrite) els.notesTextarea.focus();
  }

  function syncNoteEditorUI() {
    const idx = getActiveNotePageIndex();
    const total = state.savedNotes.length;
    const page = state.savedNotes[idx];

    els.notePageIndicator.textContent = `Page ${idx + 1} of ${total}`;
    els.btnNotePrev.disabled = idx <= 0;
    els.btnNoteNext.disabled = idx >= total - 1;

    els.noteTitleInput.value = page.title || "";
    els.notesTextarea.value = page.content || "";
    els.btnNoteDelete.classList.toggle("hidden", total <= 1);
    els.btnNoteSave.textContent = "Save Page";
    renderSavedNotes();
  }

  function renderSavedNotes() {
    els.notesCount.textContent = String(state.savedNotes.length);
    els.savedNotesList.innerHTML = "";

    state.savedNotes.forEach((note, i) => {
      const card = document.createElement("div");
      card.className = `saved-note-card${state.activeNotePageId === note.id ? " active" : ""}`;
      card.addEventListener("click", () => {
        state.activeNotePageId = note.id;
        saveState();
        syncNoteEditorUI();
        setNotesTab("write");
      });

      const head = document.createElement("div");
      head.className = "saved-note-head";

      const badge = document.createElement("span");
      badge.className = "note-page-badge";
      badge.textContent = `P${i + 1}`;

      const title = document.createElement("div");
      title.className = "saved-note-title";
      title.textContent = note.title || deriveNoteTitle("", note.content) || `Page ${i + 1}`;
      head.append(badge, title);

      const preview = document.createElement("div");
      preview.className = "saved-note-preview";
      preview.textContent = (note.content || "").trim() || "(Blank page)";

      const meta = document.createElement("div");
      meta.className = "saved-note-meta";
      meta.textContent = formatNoteTime(note.updatedAt || Date.now());

      const del = document.createElement("button");
      del.type = "button";
      del.className = "saved-note-delete";
      del.title = "Delete page";
      del.setAttribute("aria-label", `Delete Page ${i + 1}`);
      del.textContent = "×";
      del.addEventListener("click", (e) => {
        e.stopPropagation();
        deleteNoteById(note.id);
      });

      card.append(head, preview, meta, del);
      els.savedNotesList.appendChild(card);
    });
  }

  function startNewNote() {
    const newPage = createBlankPage(state.savedNotes.length + 1);
    state.savedNotes.push(newPage);
    state.activeNotePageId = newPage.id;
    saveState();
    syncNoteEditorUI();
    setNotesTab("write");
    flashNoteStatus(`Page ${state.savedNotes.length} created`);
    els.noteTitleInput.focus();
  }

  function switchNotePage(delta) {
    const idx = getActiveNotePageIndex();
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= state.savedNotes.length) return;
    state.activeNotePageId = state.savedNotes[nextIdx].id;
    saveState();
    syncNoteEditorUI();
    setNotesTab("write");
  }

  function saveCurrentNote() {
    const page = getActiveNotePage();
    const titleRaw = els.noteTitleInput.value.trim();
    const contentRaw = els.notesTextarea.value;
    if (!titleRaw && !contentRaw.trim()) {
      flashNoteStatus("Write something first");
      return;
    }

    page.title = deriveNoteTitle(titleRaw, contentRaw);
    page.content = contentRaw;
    page.updatedAt = Date.now();
    els.noteTitleInput.value = page.title;

    saveState();
    renderSavedNotes();
    const pageNum = getActiveNotePageIndex() + 1;
    flashNoteStatus(`Page ${pageNum} saved ✓`);
  }

  function deleteNoteById(id) {
    if (state.savedNotes.length <= 1) {
      const only = state.savedNotes[0];
      only.title = "";
      only.content = "";
      only.updatedAt = Date.now();
      saveState();
      syncNoteEditorUI();
      flashNoteStatus("Page cleared");
      return;
    }
    const oldIdx = state.savedNotes.findIndex((n) => n.id === id);
    state.savedNotes = state.savedNotes.filter((n) => n.id !== id);
    if (state.activeNotePageId === id) {
      const nextIdx = Math.max(0, Math.min(oldIdx, state.savedNotes.length - 1));
      state.activeNotePageId = state.savedNotes[nextIdx].id;
    }
    saveState();
    syncNoteEditorUI();
    flashNoteStatus("Page deleted");
  }

  function applyListFormat(mode) {
    const ta = els.notesTextarea;
    const value = ta.value;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;

    // Expand to full line boundaries
    const lineStart = value.lastIndexOf("\n", start - 1) + 1;
    let lineEnd = value.indexOf("\n", end);
    if (lineEnd === -1) lineEnd = value.length;

    const selectedText = value.slice(lineStart, lineEnd);
    const lines = selectedText.split("\n");

    const allNumbered = lines.every((l) => !l.trim() || /^\s*\d+\.\s*/.test(l));
    const allBulleted = lines.every((l) => !l.trim() || /^\s*[•\-*]\s*/.test(l));

    let nextNumber = 1;
    // Continue previous line's numbering if only inserting on a single empty/unnumbered line
    if (mode === "number" && lines.length === 1 && lineStart > 0) {
      const prevLineStart = value.lastIndexOf("\n", lineStart - 2) + 1;
      const prevLine = value.slice(prevLineStart, lineStart - 1);
      const prevMatch = prevLine.match(/^\s*(\d+)\.\s+/);
      if (prevMatch) nextNumber = Number(prevMatch[1]) + 1;
    }

    const transformed = lines.map((line) => {
      if (mode === "number") {
        if (allNumbered && lines.some((l) => l.trim())) {
          return line.replace(/^(\s*)\d+\.\s*/, "$1");
        }
        const stripped = line.replace(/^(\s*)(?:\d+\.\s*|[•\-*]\s*)/, "$1");
        const num = nextNumber++;
        return `${stripped.match(/^\s*/)[0]}${num}. ${stripped.trimStart()}`;
      } else {
        if (allBulleted && lines.some((l) => l.trim())) {
          return line.replace(/^(\s*)[•\-*]\s*/, "$1");
        }
        const stripped = line.replace(/^(\s*)(?:\d+\.\s*|[•\-*]\s*)/, "$1");
        return `${stripped.match(/^\s*/)[0]}• ${stripped.trimStart()}`;
      }
    });

    const replacement = transformed.join("\n");
    ta.value = value.slice(0, lineStart) + replacement + value.slice(lineEnd);
    const cursorPos = lineStart + replacement.length;
    ta.selectionStart = cursorPos;
    ta.selectionEnd = cursorPos;
    ta.focus();

    const page = getActiveNotePage();
    page.content = ta.value;
    page.updatedAt = Date.now();
    saveState();
  }

  function handleNotesEnterKey(e) {
    if (e.key !== "Enter" || e.shiftKey || e.ctrlKey || e.metaKey) return;
    const ta = els.notesTextarea;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    if (start !== end) return;

    const value = ta.value;
    const lineStart = value.lastIndexOf("\n", start - 1) + 1;
    const currentLine = value.slice(lineStart, start);

    const numMatch = currentLine.match(/^(\s*)(\d+)\.\s+(.*)$/);
    if (numMatch) {
      e.preventDefault();
      const [, indent, numStr, body] = numMatch;
      if (!body.trim()) {
        // Exit numbered list cleanly on empty item
        ta.value = value.slice(0, lineStart) + "\n" + value.slice(end);
        ta.selectionStart = ta.selectionEnd = lineStart + 1;
      } else {
        const insert = `\n${indent}${Number(numStr) + 1}. `;
        ta.value = value.slice(0, start) + insert + value.slice(end);
        ta.selectionStart = ta.selectionEnd = start + insert.length;
      }
      const page = getActiveNotePage();
      page.content = ta.value;
      page.updatedAt = Date.now();
      saveState();
      return;
    }

    const bulletMatch = currentLine.match(/^(\s*)([•\-*])\s+(.*)$/);
    if (bulletMatch) {
      e.preventDefault();
      const [, indent, marker, body] = bulletMatch;
      if (!body.trim()) {
        ta.value = value.slice(0, lineStart) + "\n" + value.slice(end);
        ta.selectionStart = ta.selectionEnd = lineStart + 1;
      } else {
        const insert = `\n${indent}${marker} `;
        ta.value = value.slice(0, start) + insert + value.slice(end);
        ta.selectionStart = ta.selectionEnd = start + insert.length;
      }
      const page = getActiveNotePage();
      page.content = ta.value;
      page.updatedAt = Date.now();
      saveState();
    }
  }

  // ---- Todos ----
  function renderTodos() {
    els.todoList.innerHTML = "";
    const remaining = state.todos.filter((t) => !t.done).length;
    const hasDone = state.todos.some((t) => t.done);

    els.todoBadge.textContent = String(remaining);
    els.todoBadge.classList.toggle("hidden", remaining === 0);
    els.btnTodoClear.classList.toggle("hidden", !hasDone);

    if (state.todos.length === 0) {
      const empty = document.createElement("li");
      empty.className = "todo-empty";
      empty.textContent = "Nothing on your list yet.";
      els.todoList.appendChild(empty);
      return;
    }

    state.todos.forEach((todo) => {
      const li = document.createElement("li");
      li.className = `todo-item${todo.done ? " done" : ""}`;

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = todo.done;
      cb.addEventListener("change", () => {
        todo.done = cb.checked;
        saveState();
        renderTodos();
      });

      const span = document.createElement("span");
      span.textContent = todo.text;

      const rm = document.createElement("button");
      rm.type = "button";
      rm.className = "todo-remove";
      rm.textContent = "×";
      rm.setAttribute("aria-label", "Remove task");
      rm.addEventListener("click", () => {
        state.todos = state.todos.filter((t) => t.id !== todo.id);
        saveState();
        renderTodos();
      });

      li.append(cb, span, rm);
      els.todoList.appendChild(li);
    });
  }

  // ---- Weather ----
  function weatherEmoji(code) {
    if (code === 0) return "☀";
    if (code <= 3) return "⛅";
    if (code <= 48) return "🌫";
    if (code <= 67) return "🌧";
    if (code <= 77) return "❄";
    if (code <= 82) return "🌦";
    return "⛈";
  }

  async function refreshWeather(force = false) {
    if (!state.showWeather || !state.weatherCity.trim()) {
      els.weatherWidget.classList.add("hidden");
      return;
    }
    const cityQuery = state.weatherCity.trim();
    const unit = state.weatherUnit;
    const cacheKey = `${cityQuery.toLowerCase()}|${unit}`;

    if (!force) {
      try {
        const cached = JSON.parse(localStorage.getItem(WEATHER_CACHE_KEY) || "null");
        if (cached && cached.key === cacheKey && Date.now() - cached.ts < 30 * 60 * 1000) {
          showWeather(cached.icon, cached.temp, cached.name, unit);
          return;
        }
      } catch {
        // ignore cache error
      }
    }

    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityQuery)}&count=1&format=json`
      );
      if (!geoRes.ok) return;
      const geo = await geoRes.json();
      if (!geo.results || !geo.results.length) return;
      const { latitude, longitude, name } = geo.results[0];
      const tempUnit = unit === "f" ? "fahrenheit" : "celsius";
      const wxRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&temperature_unit=${tempUnit}`
      );
      if (!wxRes.ok) return;
      const wx = await wxRes.json();
      const temp = Math.round(wx.current.temperature_2m);
      const icon = weatherEmoji(wx.current.weather_code);
      localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify({ key: cacheKey, icon, temp, name, ts: Date.now() }));
      showWeather(icon, temp, name, unit);
    } catch {
      els.weatherWidget.classList.add("hidden");
    }
  }

  function showWeather(icon, temp, name, unit) {
    els.weatherIcon.textContent = icon;
    els.weatherTemp.textContent = `${temp}°${unit.toUpperCase()}`;
    els.weatherCity.textContent = name;
    els.weatherWidget.classList.remove("hidden");
  }

  // ---- Visibility & Sync ----
  // ---- Wallpaper docking ----
  // With a custom image the dashboard slides into the upper-left corner and
  // scales down a little, so the photo keeps the stage.
  const DOCK_MIN_WIDTH = 820;
  const DOCK_MIN_HEIGHT = 560;
  let dockResizeTimer = 0;

  function updateWallpaperLayout() {
    const stage = els.stage;
    if (!stage) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const active =
      document.body.classList.contains("has-wallpaper") &&
      vw >= DOCK_MIN_WIDTH &&
      vh >= DOCK_MIN_HEIGHT;

    if (!active) {
      stage.classList.remove("is-docked");
      stage.style.removeProperty("--dock-transform");
      document.body.style.removeProperty("--dock-k");
      return;
    }

    // Turn on the docked CSS first so the quote leaves its fixed bottom slot
    // and becomes the last item of the measured column.
    stage.classList.add("is-docked");

    const sections = [els.clockSection, els.searchSection, els.linksSection, els.quoteSection].filter(
      (el) => el && !el.classList.contains("hidden") && el.offsetWidth > 0 && el.offsetHeight > 0
    );
    if (!sections.length) {
      stage.classList.remove("is-docked");
      stage.style.removeProperty("--dock-transform");
      document.body.style.removeProperty("--dock-k");
      return;
    }

    // Untransformed bounds of the visible dashboard column
    const left = Math.min(...sections.map((el) => el.offsetLeft));
    const top = Math.min(...sections.map((el) => el.offsetTop));
    const right = Math.max(...sections.map((el) => el.offsetLeft + el.offsetWidth));
    const bottom = Math.max(...sections.map((el) => el.offsetTop + el.offsetHeight));
    const groupW = Math.max(1, right - left);
    const groupH = Math.max(1, bottom - top);
    const groupCx = (left + right) / 2;
    const groupCy = (top + bottom) / 2;

    // Resolution multiplier: grows on 1440p / 4K viewports (100% display
    // scaling) so the corner dashboard, scrim and controls stay comfortable
    // to read instead of looking tiny on big screens. Stays 1 up to 1080p.
    const k = Math.max(1, Math.min(vw / 1920, vh / 1080, 2));
    document.body.style.setProperty("--dock-k", k.toFixed(3));

    const padLeft = Math.round(Math.min(24, Math.max(14, vw * 0.015)) * k);
    const padTop = Math.round(68 * k); // clears the settings button in the corner
    const padBottom = Math.round(28 * k);

    // Keep the whole column compact in the top-left so the photo keeps the stage
    const maxScale = 0.72 * k;
    let scale = maxScale;
    scale = Math.min(scale, (vh - padTop - padBottom) / groupH);
    scale = Math.min(scale, (vw * 0.44) / groupW);
    scale = Math.max(0.44 * k, Math.min(scale, maxScale));

    // .stage scales about the viewport centre, so offset from that centre
    const targetX = padLeft + (groupW * scale) / 2;
    const targetY = padTop + (groupH * scale) / 2;
    const cx = vw / 2;
    const cy = vh / 2;
    const dx = targetX - (cx + scale * (groupCx - cx));
    const dy = targetY - (cy + scale * (groupCy - cy));

    stage.style.setProperty(
      "--dock-transform",
      `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${scale.toFixed(3)})`
    );
  }

  function scheduleWallpaperLayout() {
    clearTimeout(dockResizeTimer);
    dockResizeTimer = setTimeout(() => {
      updateWallpaperLayout();
      // Re-check the wallpaper so the upscaled canvas tracks the new pixel size
      if (state.bgImage) prepareWallpaper();
    }, 120);
  }

  function applyVisibility() {
    els.clockSection.classList.toggle("hidden", !state.showClock && !state.showDate && !state.showGreeting);
    els.clockDisplay.classList.toggle("hidden", !state.showClock);
    els.clockDate.classList.toggle("hidden", !state.showDate);
    els.greeting.classList.toggle("hidden", !state.showGreeting);
    els.searchSection.classList.toggle("hidden", !state.showSearch);
    els.linksSection.classList.toggle("hidden", !state.showLinks);
    els.quoteSection.classList.toggle("hidden", !state.showQuote);
    els.btnNotesToggle.classList.toggle("hidden", !state.showNotes);
    els.btnTodoToggle.classList.toggle("hidden", !state.showTodo);
    if (!state.showNotes) els.notesPanel.classList.add("hidden");
    if (!state.showTodo) els.todoPanel.classList.add("hidden");
    if (!state.showWeather) els.weatherWidget.classList.add("hidden");
    updateWallpaperLayout();
  }

  function syncSettingsUI() {
    els.bgBlur.value = String(state.bgBlur);
    els.bgDim.value = String(state.bgDim);
    els.optClockFont.value = state.clockFont;
    els.clockSize.value = String(state.clockSize);
    els.bgImageUrl.value = state.bgImage && /^https?:\/\//i.test(state.bgImage) ? state.bgImage : "";
    els.optShowClock.checked = state.showClock;
    els.optHour24.checked = state.hour24;
    els.optShowSeconds.checked = state.showSeconds;
    els.optShowDate.checked = state.showDate;
    els.optShowGreeting.checked = state.showGreeting;
    els.optUserName.value = state.userName;
    els.optShowSearch.checked = state.showSearch;
    els.optSearchEngine.value = state.searchEngine;
    els.optShowLinks.checked = state.showLinks;
    els.optShowLinkLabels.checked = state.showLinkLabels;
    if (els.optPinnedLimit) els.optPinnedLimit.value = String(state.pinnedAppsLimit ?? 6);
    els.optIconSource.value = state.iconSource;
    els.optShowQuote.checked = state.showQuote;
    els.optQuoteMode.value = state.quoteMode;
    els.optQuoteInterval.value = String(state.quoteInterval);
    els.optCustomMessage.value = state.customMessage;
    els.optShowNotes.checked = state.showNotes;
    els.optShowTodo.checked = state.showTodo;
    els.optShowWeather.checked = state.showWeather;
    els.optWeatherCity.value = state.weatherCity;
    els.optWeatherUnit.value = state.weatherUnit;
    syncNoteEditorUI();
  }

  function renderAll() {
    applyThemeAndBackground();
    applyVisibility();
    updateClock();
    startOrStopSmoothClockLoop();
    renderEngineUI();
    renderLinks();
    renderQuote(false);
    restartQuoteRotation();
    renderTodos();
    syncSettingsUI();
    refreshWeather(false);
    updateWallpaperLayout();
  }

  // ---- Drawer & Modal Helpers ----
  function openSettings() {
    els.settingsDrawer.classList.remove("hidden");
    els.drawerBackdrop.classList.remove("hidden");
  }

  function closeSettings() {
    els.settingsDrawer.classList.add("hidden");
    els.drawerBackdrop.classList.add("hidden");
  }

  function openLinkModal(id) {
    editingLinkId = id;
    if (id) {
      const existing = state.links.find((l) => l.id === id);
      if (!existing) return;
      els.linkModalTitle.textContent = "Edit Quick Link";
      els.linkNameInput.value = existing.name;
      els.linkUrlInput.value = existing.url;
      els.linkIconInput.value = existing.icon || "";
      els.btnLinkDelete.classList.remove("hidden");
    } else {
      els.linkModalTitle.textContent = "Add Quick Link";
      els.linkNameInput.value = "";
      els.linkUrlInput.value = "";
      els.linkIconInput.value = "";
      els.btnLinkDelete.classList.add("hidden");
    }
    updateLinkModalPreview();
    els.linkModalBackdrop.classList.remove("hidden");
    els.linkNameInput.focus();
  }

  function closeLinkModal() {
    els.linkModalBackdrop.classList.add("hidden");
    editingLinkId = null;
  }

  function toggleFocusMode() {
    const active = document.body.classList.toggle("focus-mode");
    els.focusEye.classList.toggle("hidden", active);
    els.focusEyeOff.classList.toggle("hidden", !active);
  }

  function buildPresetControls() {
    BG_PRESETS.forEach((p) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "preset-card";
      card.dataset.preset = p.id;
      card.style.backgroundImage = p.css;
      const label = document.createElement("span");
      label.textContent = p.label;
      card.appendChild(label);
      card.addEventListener("click", () => {
        state.bgPreset = p.id;
        state.bgImage = "";
        els.bgImageUrl.value = "";
        wallpaper.noteDismissedFor = "";
        setBgImageStatus("");
        saveState();
        applyThemeAndBackground();
      });
      els.bgPresets.appendChild(card);
    });

    ACCENTS.forEach((a) => {
      const sw = document.createElement("button");
      sw.type = "button";
      sw.className = "swatch";
      sw.dataset.accent = a.id;
      sw.style.background = a.color;
      sw.setAttribute("aria-label", a.id);
      sw.addEventListener("click", () => {
        state.accent = a.id;
        saveState();
        applyThemeAndBackground();
      });
      els.accentSwatches.appendChild(sw);
    });

    CLOCK_STYLES.forEach((cs) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "clock-style-card";
      card.dataset.clockStyle = cs.id;
      card.innerHTML = `<div class="clock-style-preview">${cs.preview}</div><span class="clock-style-name">${cs.name}</span>`;
      card.addEventListener("click", () => {
        state.clockStyle = cs.id;
        saveState();
        applyThemeAndBackground();
        updateClock();
        startOrStopSmoothClockLoop();
        updateWallpaperLayout();
      });
      els.clockStyleGrid.appendChild(card);
    });
  }

  function bindEvents() {
    // Corner controls
    els.btnSettings.addEventListener("click", openSettings);
    els.btnSettingsClose.addEventListener("click", closeSettings);
    els.drawerBackdrop.addEventListener("click", closeSettings);
    els.btnFocus.addEventListener("click", toggleFocusMode);

    // Wallpaper quality notice: "Fix" jumps to the background controls
    els.wallpaperNoteMain.addEventListener("click", () => {
      openSettings();
      const group = els.bgImageUrl.closest(".setting-group");
      if (group && typeof group.scrollIntoView === "function") {
        group.scrollIntoView({ block: "start" });
      }
      requestAnimationFrame(() => {
        els.bgImageUrl.focus();
        els.bgImageUrl.select();
      });
    });
    els.wallpaperNoteClose.addEventListener("click", () => {
      wallpaper.noteDismissedFor = state.bgImage;
      renderWallpaperNote();
    });

    // Search
    els.engineToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      els.engineMenu.classList.toggle("hidden");
    });
    document.addEventListener("click", (e) => {
      if (!els.searchSection.contains(e.target)) {
        els.engineMenu.classList.add("hidden");
      }
      if (els.otherAppsMenu && !els.linksSection.contains(e.target)) {
        els.otherAppsMenu.classList.add("hidden");
      }
    });
    els.searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = els.searchInput.value.trim();
      if (!q) return;
      const engine = SEARCH_ENGINES[state.searchEngine] || SEARCH_ENGINES.google;
      window.location.href = engine.url(q);
    });

    // Quote cycle & hover pause
    els.quoteBtn.addEventListener("click", () => {
      if (state.customMessage.trim()) return;
      nextQuote(true);
      restartQuoteRotation();
    });
    els.quoteBtn.addEventListener("mouseenter", () => {
      quoteHovered = true;
    });
    els.quoteBtn.addEventListener("mouseleave", () => {
      quoteHovered = false;
    });

    // Notes
    els.btnNotesToggle.addEventListener("click", () => {
      const opening = els.notesPanel.classList.toggle("hidden") === false;
      els.btnNotesToggle.setAttribute("aria-expanded", String(opening));
      if (opening && activeNotesTab === "write") els.notesTextarea.focus();
    });
    els.btnNotesClose.addEventListener("click", () => {
      els.notesPanel.classList.add("hidden");
      els.btnNotesToggle.setAttribute("aria-expanded", "false");
    });
    els.btnNoteNew.addEventListener("click", startNewNote);
    els.btnNotePrev.addEventListener("click", () => switchNotePage(-1));
    els.btnNoteNext.addEventListener("click", () => switchNotePage(1));
    els.tabNoteWrite.addEventListener("click", () => setNotesTab("write"));
    els.tabNoteSaved.addEventListener("click", () => {
      renderSavedNotes();
      setNotesTab("saved");
    });
    els.noteTitleInput.addEventListener("input", () => {
      const page = getActiveNotePage();
      page.title = els.noteTitleInput.value;
      page.updatedAt = Date.now();
      saveState();
      renderSavedNotes();
    });
    els.notesTextarea.addEventListener("input", () => {
      const page = getActiveNotePage();
      page.content = els.notesTextarea.value;
      page.updatedAt = Date.now();
      saveState();
    });
    els.notesTextarea.addEventListener("keydown", handleNotesEnterKey);
    els.btnNoteNumbered.addEventListener("click", () => applyListFormat("number"));
    els.btnNoteBullet.addEventListener("click", () => applyListFormat("bullet"));
    els.btnNoteSave.addEventListener("click", saveCurrentNote);
    els.btnNoteDelete.addEventListener("click", () => {
      deleteNoteById(getActiveNotePage().id);
    });

    // Todo
    els.btnTodoToggle.addEventListener("click", () => {
      const opening = els.todoPanel.classList.toggle("hidden") === false;
      els.btnTodoToggle.setAttribute("aria-expanded", String(opening));
      if (opening) els.todoInput.focus();
    });
    els.btnTodoClose.addEventListener("click", () => {
      els.todoPanel.classList.add("hidden");
      els.btnTodoToggle.setAttribute("aria-expanded", "false");
    });
    els.todoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = els.todoInput.value.trim();
      if (!text) return;
      state.todos.push({ id: `t_${Date.now()}`, text, done: false });
      els.todoInput.value = "";
      saveState();
      renderTodos();
    });
    els.btnTodoClear.addEventListener("click", () => {
      state.todos = state.todos.filter((t) => !t.done);
      saveState();
      renderTodos();
    });

    // Weather refresh
    els.weatherWidget.addEventListener("click", () => refreshWeather(true));

    // Settings controls
    els.btnApplyBgUrl.addEventListener("click", () => {
      applyBackgroundUrl(els.bgImageUrl.value);
    });
    els.bgImageUrl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        applyBackgroundUrl(els.bgImageUrl.value);
      }
    });
    els.bgImageFile.addEventListener("change", () => {
      const file = els.bgImageFile.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          state.bgImage = reader.result;
          els.bgImageUrl.value = "";
          wallpaper.noteDismissedFor = "";
          saveState();
          applyThemeAndBackground();
        }
      };
      reader.readAsDataURL(file);
      els.bgImageFile.value = "";
    });
    els.btnClearBgImage.addEventListener("click", () => {
      state.bgImage = "";
      els.bgImageUrl.value = "";
      wallpaper.noteDismissedFor = "";
      setBgImageStatus("");
      saveState();
      applyThemeAndBackground();
    });

    els.bgBlur.addEventListener("input", () => {
      state.bgBlur = Number(els.bgBlur.value);
      applyThemeAndBackground();
      saveState();
    });
    els.bgDim.addEventListener("input", () => {
      state.bgDim = Number(els.bgDim.value);
      applyThemeAndBackground();
      saveState();
    });
    els.optClockFont.addEventListener("change", () => {
      state.clockFont = els.optClockFont.value;
      applyThemeAndBackground();
      saveState();
    });
    els.clockSize.addEventListener("input", () => {
      state.clockSize = Number(els.clockSize.value);
      applyThemeAndBackground();
      saveState();
    });

    const bindToggle = (el, key, after) => {
      el.addEventListener("change", () => {
        state[key] = el.checked;
        saveState();
        applyVisibility();
        if (after) after();
      });
    };

    bindToggle(els.optShowClock, "showClock", startOrStopSmoothClockLoop);
    bindToggle(els.optHour24, "hour24", () => {
      updateClock();
      updateWallpaperLayout();
    });
    bindToggle(els.optShowSeconds, "showSeconds", () => {
      updateClock();
      startOrStopSmoothClockLoop();
      updateWallpaperLayout();
    });
    bindToggle(els.optShowDate, "showDate");
    bindToggle(els.optShowGreeting, "showGreeting");
    bindToggle(els.optShowSearch, "showSearch");
    bindToggle(els.optShowLinks, "showLinks");
    bindToggle(els.optShowLinkLabels, "showLinkLabels", renderLinks);
    if (els.optPinnedLimit) {
      els.optPinnedLimit.addEventListener("change", () => {
        state.pinnedAppsLimit = Number(els.optPinnedLimit.value);
        saveState();
        renderLinks();
      });
    }
    bindToggle(els.optShowQuote, "showQuote", restartQuoteRotation);
    bindToggle(els.optShowNotes, "showNotes");
    bindToggle(els.optShowTodo, "showTodo");
    bindToggle(els.optShowWeather, "showWeather", () => refreshWeather(false));

    els.optIconSource.addEventListener("change", () => {
      state.iconSource = els.optIconSource.value;
      saveState();
      renderLinks();
    });
    els.optUserName.addEventListener("input", () => {
      state.userName = els.optUserName.value;
      saveState();
      updateClock();
    });
    els.optSearchEngine.addEventListener("change", () => {
      state.searchEngine = els.optSearchEngine.value;
      saveState();
      renderEngineUI();
    });
    els.optQuoteMode.addEventListener("change", () => {
      state.quoteMode = els.optQuoteMode.value;
      state.quoteIndex = 0;
      saveState();
      renderQuote(true);
      restartQuoteRotation();
    });
    els.optQuoteInterval.addEventListener("change", () => {
      state.quoteInterval = Number(els.optQuoteInterval.value);
      saveState();
      restartQuoteRotation();
    });
    els.optCustomMessage.addEventListener("input", () => {
      state.customMessage = els.optCustomMessage.value;
      saveState();
      renderQuote(false);
      restartQuoteRotation();
    });
    els.btnSaveWeather.addEventListener("click", () => {
      state.weatherCity = els.optWeatherCity.value.trim();
      saveState();
      refreshWeather(true);
    });
    els.optWeatherUnit.addEventListener("change", () => {
      state.weatherUnit = els.optWeatherUnit.value;
      saveState();
      refreshWeather(true);
    });

    els.btnAddLinkSettings.addEventListener("click", () => openLinkModal(null));

    // Link modal live preview
    const schedulePreview = () => {
      clearTimeout(previewDebounce);
      previewDebounce = setTimeout(updateLinkModalPreview, 180);
    };
    els.linkNameInput.addEventListener("input", schedulePreview);
    els.linkUrlInput.addEventListener("input", schedulePreview);
    els.linkIconInput.addEventListener("input", schedulePreview);

    els.btnLinkModalClose.addEventListener("click", closeLinkModal);
    els.btnLinkCancel.addEventListener("click", closeLinkModal);
    els.linkModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.linkModalBackdrop) closeLinkModal();
    });
    els.linkModal.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = els.linkNameInput.value.trim();
      const url = normalizeUrl(els.linkUrlInput.value);
      const iconRaw = els.linkIconInput.value.trim();
      const icon = iconRaw ? normalizeUrl(iconRaw) : "";
      if (!name || !url) return;
      if (editingLinkId) {
        const target = state.links.find((l) => l.id === editingLinkId);
        if (target) {
          target.name = name;
          target.url = url;
          target.icon = icon;
        }
      } else {
        state.links.push({ id: `l_${Date.now()}`, name, url, icon });
      }
      saveState();
      renderLinks();
      closeLinkModal();
    });
    els.btnLinkDelete.addEventListener("click", () => {
      if (!editingLinkId) return;
      state.links = state.links.filter((l) => l.id !== editingLinkId);
      saveState();
      renderLinks();
      closeLinkModal();
    });

    // Export / Import / Reset
    els.btnExport.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "nocturne-tab-backup.json";
      a.click();
      URL.revokeObjectURL(url);
    });
    els.btnImportFile.addEventListener("change", () => {
      const file = els.btnImportFile.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          state = migrateState(JSON.parse(String(reader.result)));
          saveState();
          renderAll();
        } catch {
          // ignore malformed JSON
        }
      };
      reader.readAsText(file);
      els.btnImportFile.value = "";
    });
    els.btnReset.addEventListener("click", () => {
      state = structuredClone(DEFAULT_STATE);
      localStorage.removeItem(WEATHER_CACHE_KEY);
      saveState();
      renderAll();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if (e.key === "Escape") {
        closeLinkModal();
        closeSettings();
        els.engineMenu.classList.add("hidden");
        if (els.otherAppsMenu) els.otherAppsMenu.classList.add("hidden");
        if (typing) e.target.blur();
        return;
      }
      // Ctrl+S inside Notes saves the note cleanly
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s" && !els.notesPanel.classList.contains("hidden")) {
        if (e.target === els.notesTextarea || e.target === els.noteTitleInput) {
          e.preventDefault();
          saveCurrentNote();
          return;
        }
      }
      if (typing) return;
      if (e.key === "/" && state.showSearch) {
        e.preventDefault();
        els.searchInput.focus();
      } else if (e.key.toLowerCase() === "s") {
        e.preventDefault();
        openSettings();
      } else if (e.key.toLowerCase() === "f") {
        e.preventDefault();
        toggleFocusMode();
      }
    });
  }

  buildPresetControls();
  bindEvents();
  renderAll();
  setInterval(updateClock, 1000);

  // Let the first paint land on the saved layout, then enable layout transitions
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.classList.remove("preload");
      updateWallpaperLayout();
    });
  });

  window.addEventListener("resize", scheduleWallpaperLayout);
  window.addEventListener("load", updateWallpaperLayout);
})();
