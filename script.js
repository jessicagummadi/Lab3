
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap');

:root {
    --ink: #351923;
    --wine: #642B3B;
    --muted: #A66B58;
    --cream: #FFF6EB;
    --paper: #FFF9F2;
    --gold: #C9A46A;
    --sage: #E5D4C8;
    --line: #E6D6C9;
    --shadow: 0 14px 40px rgba(53, 25, 35, 0.12);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    scroll-padding-top: 90px;
}

body {
    background: var(--cream);
    color: var(--ink);
    font-family: 'DM Sans', sans-serif;
    line-height: 1.6;
}

a {
    color: inherit;
    text-decoration: none;
}

button,
input {
    font: inherit;
}

button {
    cursor: pointer;
}

/* HEADER AND NAVIGATION */

.site-header {
    min-height: 76px;
    padding: 0 7%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: rgba(255, 246, 235, 0.97);
    border-bottom: 1px solid var(--line);
    position: sticky;
    top: 0;
    z-index: 1000;
    backdrop-filter: blur(12px);
}

.brand {
    display: flex;
    gap: 11px;
    align-items: center;
}

.brand-mark {
    width: 42px;
    height: 42px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--wine);
    color: white;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 1px;
}

.brand strong,
.brand small {
    display: block;
}

.brand strong {
    color: var(--ink);
    font-size: 15px;
    letter-spacing: 0.3px;
}

.brand small {
    color: var(--muted);
    font-size: 10px;
}

nav {
    display: flex;
    align-items: center;
    gap: 21px;
}

nav a {
    color: var(--wine);
    font-size: 11px;
    font-weight: 700;
    transition: color 0.3s ease;
}

nav a:hover {
    color: var(--gold);
}

.menu-toggle {
    display: none;
    border: 0;
    background: none;
    color: var(--wine);
    font-size: 25px;
}

/* HERO SECTION */

.hero {
    min-height: 475px;
    padding: 65px 10%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 50px;
    position: relative;
    overflow: hidden;
    background:
        radial-gradient(circle at 75% 50%, var(--sage) 0, transparent 31%),
        var(--cream);
}

#particles-js {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
}

.hero-content,
.welcome-content {
    position: relative;
    z-index: 1;
    max-width: 510px;
}

.eyebrow {
    color: var(--gold);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 2px;
    margin-bottom: 12px;
}

h1,
h2 {
    font-family: 'Playfair Display', serif;
}

h1 {
    color: var(--ink);
    font-size: clamp(42px, 6vw, 68px);
    line-height: 1.1;
    letter-spacing: -1.5px;
    margin-bottom: 20px;
}

h1 span {
    color: var(--wine);
}

h2,
h3,
p {
    margin-top: 0;
}

.hero-content > p,
.welcome-content > p {
    max-width: 430px;
    color: var(--muted);
    font-size: 14px;
    margin-bottom: 27px;
}

.welcome-content {
    max-width: 650px;
    padding: 45px 20px;
    text-align: center;
}

.welcome-content h1 {
    color: var(--gold);
    font-size: clamp(32px, 5vw, 48px);
    margin-bottom: 20px;
}

.welcome-content h2 {
    color: var(--wine);
    font-size: clamp(23px, 3vw, 30px);
    min-height: 40px;
    margin-bottom: 15px;
}

.welcome-content p {
    color: var(--ink);
    font-size: 15px;
    margin: 0 auto 25px;
}

.primary-link {
    display: inline-flex;
    align-items: center;
    gap: 20px;
    padding: 13px 19px;
    background: var(--wine);
    color: white;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 700;
    transition: 0.3s ease;
}

.primary-link:hover {
    background: var(--ink);
    transform: translateY(-3px);
}

.primary-link span {
    font-size: 18px;
}

/* HERO IMAGE */

.hero-art {
    width: 350px;
    min-width: 270px;
    min-height: 270px;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    z-index: 1;
    padding: 20px;
}

.hero-image {
    width: 320px;
    height: 320px;
    max-width: 100%;
    object-fit: cover;
    object-position: center;
    border-radius: 50%;
    border: 5px solid var(--gold);
    box-shadow:
        0 15px 40px rgba(0, 0, 0, 0.3),
        0 0 25px rgba(201, 164, 106, 0.3);
    animation: floatPlate 4s ease-in-out infinite;
    transition: transform 0.4s ease, box-shadow 0.4s ease;
}

.hero-image:hover {
    transform: scale(1.05);
    box-shadow:
        0 18px 45px rgba(0, 0, 0, 0.4),
        0 0 35px rgba(201, 164, 106, 0.5);
}

.floating-note {
    position: absolute;
    right: -4px;
    bottom: 20px;
    padding: 13px 18px;
    background: var(--paper);
    border-radius: 7px;
    box-shadow: var(--shadow);
    color: var(--muted);
    font-size: 10px;
    transform: rotate(4deg);
}

.floating-note b {
    color: var(--wine);
    font-size: 13px;
}

@keyframes floatPlate {
    0%, 100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-12px);
    }
}

/* COMMON SECTIONS */

.section {
    padding: 75px 10%;
}

.section-tint {
    background: var(--sage);
}

.section-heading {
    max-width: 650px;
    margin-bottom: 34px;
}

.section-heading h2 {
    color: var(--ink);
    font-size: clamp(28px, 4vw, 39px);
    letter-spacing: -0.7px;
    margin-bottom: 8px;
}

.section-heading > p:last-child {
    color: var(--muted);
    font-size: 13px;
}

/* VARIABLE AND SCOPE CARDS */

.concept-grid,
.event-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 18px;
}

.concept-card,
.demo-panel {
    background: var(--paper);
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 25px;
    box-shadow: 0 6px 20px rgba(53, 25, 35, 0.05);
}

.concept-card h3,
.demo-panel h3 {
    color: var(--ink);
    font-size: 17px;
    margin: 10px 0;
}

.concept-card p {
    color: var(--muted);
    font-size: 12px;
}

.tag {
    display: inline-block;
    color: var(--wine);
    background: var(--sage);
    padding: 5px 9px;
    border-radius: 3px;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.5px;
}

/* BUTTONS */

.secondary-btn,
.primary-btn {
    border: 0;
    border-radius: 4px;
    padding: 10px 14px;
    font-size: 11px;
    font-weight: 700;
    transition: transform 0.2s ease, background 0.2s ease;
}

.secondary-btn {
    background: var(--sage);
    color: var(--ink);
}

.secondary-btn:hover {
    background: var(--muted);
    color: white;
    transform: translateY(-2px);
}

.primary-btn {
    background: var(--wine);
    color: white;
}

.primary-btn:hover {
    background: var(--ink);
    transform: translateY(-2px);
}

/* OUTPUT AREAS */

.hint {
    color: var(--muted);
    font-size: 11px;
    margin: 20px 0 8px;
}

.output {
    background: var(--ink);
    color: var(--cream);
    border-radius: 6px;
    padding: 17px;
    min-height: 68px;
    overflow-x: auto;
    white-space: pre-wrap;
    font: 11px/1.7 ui-monospace, SFMono-Regular, Consolas, monospace;
}

/* FUNCTION SECTION */

.function-layout {
    display: grid;
    grid-template-columns: 1.2fr 0.8fr;
    gap: 18px;
}

.button-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 9px;
    margin-top: 17px;
}

.demo-panel {
    background: var(--wine);
    color: white;
}

.demo-panel h3 {
    color: white;
}

.demo-panel .tag {
    background: var(--gold);
    color: var(--ink);
}

.demo-panel .output {
    background: var(--ink);
    min-height: 170px;
}

/* EVENTS SECTION */

.event-grid {
    grid-template-columns: repeat(3, 1fr);
}

.event-playground {
    min-height: 145px;
    margin-top: 14px;
    padding: 15px;
    text-align: center;
    border: 1px dashed var(--gold);
    border-radius: 6px;
    background: var(--paper);
    transition: 0.2s ease;
}

.event-playground.active {
    background: var(--sage);
    border-color: var(--wine);
}

.big-emoji {
    display: block;
    font-size: 30px;
}

.event-playground p {
    margin: 7px 0 3px;
    color: var(--ink);
}

.event-playground small {
    color: var(--wine);
    font-size: 10px;
}

.text-input {
    width: 100%;
    border: 1px solid var(--line);
    border-radius: 4px;
    background: var(--paper);
    padding: 11px 12px;
    outline: none;
    font-size: 12px;
    color: var(--ink);
}

.text-input:focus {
    border-color: var(--wine);
    box-shadow: 0 0 0 3px rgba(100, 43, 59, 0.12);
}

.event-result {
    color: var(--wine);
    font-size: 11px;
    margin: 12px 0 0;
    min-height: 18px;
}

.form-demo {
    margin-top: 18px;
}

.form-demo form {
    display: flex;
    gap: 10px;
    max-width: 520px;
}

.form-demo form .text-input {
    flex: 1;
}

/* EVENT TRIGGERS */

#triggers .concept-card {
    margin-bottom: 18px;
}

#triggerStatus,
#customEventStatus {
    margin-top: 12px;
}

/* POPUP SECTION */

.popup-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
}

.popup-card {
    text-align: center;
}

.popup-icon {
    width: 39px;
    height: 39px;
    display: inline-grid;
    place-items: center;
    border-radius: 50%;
    background: var(--sage);
    color: var(--gold);
    font-family: Georgia, serif;
    font-size: 22px;
}

.popup-card .secondary-btn {
    margin-top: 5px;
}

/* FOOD MENU */

.menu-section {
    padding-bottom: 85px;
}

.menu-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 18px;
}

.menu-toolbar .text-input {
    max-width: 320px;
    background: var(--paper);
}

.menu-count {
    color: var(--muted);
    font-size: 11px;
}

.food-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 18px;
}

/* FOOD CARDS */

.food-card {
    min-width: 0;
    overflow: hidden;
    background: var(--paper);
    border: 1px solid var(--line);
    border-radius: 12px;
    box-shadow: 0 6px 20px rgba(53, 25, 35, 0.06);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    transform-style: preserve-3d;
}

.food-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow);
}

/* FOOD IMAGES */

.food-image {
    width: 100%;
    height: 200px;
    display: block;
    object-fit: cover;
    object-position: center;
    border-bottom: 2px solid var(--gold);
    background: var(--sage);
    transition: transform 0.4s ease, filter 0.4s ease;
}

.food-card:hover .food-image {
    transform: scale(1.04);
    filter: brightness(1.08);
}

/* FOOD DETAILS */

.food-info {
    padding: 15px;
}

.food-category {
    display: block;
    color: var(--gold);
    font-size: 9px;
    letter-spacing: 1px;
    font-weight: 700;
}

.food-info h3 {
    color: var(--ink);
    font-size: 15px;
    margin: 6px 0 13px;
}

.food-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
}

.food-bottom strong {
    color: var(--wine);
    font-size: 14px;
}

.add-btn {
    border: 0;
    border-radius: 4px;
    background: var(--wine);
    color: white;
    padding: 8px 12px;
    font-size: 10px;
    font-weight: 700;
    transition: background 0.3s ease, transform 0.3s ease;
}

.add-btn:hover {
    background: var(--ink);
    transform: translateY(-2px);
}

/* SHOPPING CART */

.cart-layout {
    display: grid;
    grid-template-columns: 1.4fr 0.8fr;
    gap: 18px;
    margin-top: 28px;
    align-items: start;
}

.cart-panel,
.bill-panel {
    background: var(--paper);
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 23px;
}

.cart-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.cart-heading h3,
.bill-panel h3 {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    color: var(--ink);
    margin: 0 0 15px;
}

.cart-badge {
    background: var(--sage);
    color: var(--wine);
    padding: 5px 9px;
    border-radius: 20px;
    font-size: 10px;
}

.empty-cart {
    color: var(--muted);
    text-align: center;
    padding: 28px 5px;
    font-size: 12px;
}

.cart-row {
    display: grid;
    grid-template-columns: 1fr auto auto;
    align-items: center;
    gap: 15px;
    padding: 13px 0;
    border-top: 1px solid var(--line);
}

.cart-row strong {
    display: block;
    font-size: 12px;
}

.cart-row small {
    color: var(--muted);
    font-size: 10px;
}

.quantity-controls {
    display: flex;
    align-items: center;
    gap: 8px;
}

.quantity-controls button {
    width: 25px;
    height: 25px;
    border: 1px solid var(--line);
    background: var(--paper);
    border-radius: 4px;
    color: var(--wine);
}

.quantity-controls button:hover {
    background: var(--sage);
}

.quantity-controls span {
    font-size: 11px;
    min-width: 12px;
    text-align: center;
}

.remove-btn {
    border: 0;
    background: none;
    color: #B45C4E;
    font-size: 10px;
}

.remove-btn:hover {
    color: var(--ink);
    text-decoration: underline;
}

/* BILL DETAILS */

.bill-panel {
    background: var(--paper);
}

.bill-panel h3 {
    margin-bottom: 20px;
}

.bill-line {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 0;
    border-bottom: 1px solid var(--line);
    color: var(--muted);
    font-size: 11px;
}

.bill-line strong {
    color: var(--ink);
}

.discount-line strong {
    color: var(--wine);
}

.total-line {
    margin-top: 8px;
    border-bottom: 0;
    color: var(--ink);
    font-weight: 700;
    font-size: 13px;
}

.total-line strong {
    color: var(--wine);
    font-size: 19px;
}

.order-btn {
    width: 100%;
    margin-top: 12px;
    padding: 13px;
}

.bill-note {
    display: block;
    color: var(--muted);
    font-size: 9px;
    text-align: center;
    margin-top: 10px;
}

.order-message {
    color: var(--wine);
    font-size: 11px;
    text-align: center;
    margin: 12px 0 0;
}

/* CONSOLE NOTE */

.console-note {
    margin: 0;
    padding: 48px 10%;
    background: var(--sage);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 25px;
}

.console-note h2 {
    color: var(--ink);
    font-size: 28px;
    margin-bottom: 7px;
}

.console-note p:not(.eyebrow) {
    color: var(--muted);
    font-size: 12px;
    max-width: 470px;
    margin-bottom: 0;
}

.console-shortcut {
    padding: 14px 18px;
    border: 1px solid var(--gold);
    border-radius: 5px;
    color: var(--wine);
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
}

.console-shortcut span {
    color: var(--muted);
    font-weight: 400;
}

/* FOOTER */

footer {
    display: flex;
    justify-content: space-between;
    padding: 20px 10%;
    background: var(--ink);
    color: var(--cream);
    font-size: 10px;
}

footer span:first-child {
    font-weight: 700;
    letter-spacing: 0.5px;
}

/* DARK THEME */

body.dark {
    --ink: #FFF6EB;
    --wine: #C9A46A;
    --muted: #D8BBAA;
    --cream: #24151B;
    --paper: #351923;
    --gold: #E2BD7D;
    --sage: #4B3039;
    --line: #60434B;
    --shadow: 0 14px 40px rgba(0, 0, 0, 0.25);
}

body.dark .site-header {
    background: rgba(36, 21, 27, 0.97);
}

body.dark nav a,
body.dark .brand strong,
body.dark .concept-card h3,
body.dark .food-info h3 {
    color: var(--ink);
}

body.dark .hero {
    background: var(--cream);
}

body.dark .food-card,
body.dark .concept-card,
body.dark .cart-panel,
body.dark .bill-panel,
body.dark .demo-panel {
    background: var(--paper);
}

body.dark .text-input {
    background: var(--paper);
    color: var(--ink);
    border-color: var(--line);
}

/* TABLET RESPONSIVENESS */

@media (max-width: 1050px) {
    nav {
        gap: 11px;
    }

    nav a {
        font-size: 10px;
    }

    .food-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .food-image {
        height: 190px;
    }
}

/* MOBILE RESPONSIVENESS */

@media (max-width: 760px) {
    .site-header {
        padding: 0 5%;
    }

    .menu-toggle {
        display: block;
    }

    nav {
        display: none;
        position: absolute;
        top: 75px;
        left: 0;
        right: 0;
        padding: 18px 6%;
        background: var(--paper);
        border-bottom: 1px solid var(--line);
        flex-direction: column;
        align-items: flex-start;
        gap: 15px;
    }

    nav.open {
        display: flex;
    }

    .hero {
        padding: 55px 7%;
        min-height: auto;
        flex-direction: column;
        text-align: center;
    }

    .hero-content,
    .welcome-content {
        margin: auto;
    }

    .hero-content > p,
    .welcome-content > p {
        margin-left: auto;
        margin-right: auto;
    }

    .hero-art {
        width: 270px;
        min-width: 0;
        min-height: 250px;
        margin: 15px auto 0;
    }

    .hero-image {
        width: 250px;
        height: 250px;
    }

    .floating-note {
        right: -5px;
        bottom: 8px;
    }

    .section {
        padding: 58px 7%;
    }

    .event-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .food-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .food-image {
        height: 170px;
    }

    .cart-layout {
        grid-template-columns: 1fr;
    }

    .popup-row {
        grid-template-columns: repeat(2, 1fr);
    }

    .console-note {
        padding: 38px 7%;
    }
}

/* SMALL MOBILE SCREENS */

@media (max-width: 520px) {
    .hero {
        display: flex;
    }

    .hero-image {
        width: 210px;
        height: 210px;
    }

    .hero-art {
        width: 230px;
        min-height: 220px;
    }

    .concept-grid,
    .function-layout,
    .event-grid,
    .popup-row {
        grid-template-columns: 1fr;
    }

    .form-demo form {
        flex-direction: column;
    }

    .menu-toolbar {
        align-items: stretch;
        flex-direction: column;
    }

    .menu-toolbar .text-input {
        max-width: 100%;
    }

    .food-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 9px;
    }

    .food-image {
        height: 145px;
    }

    .food-info {
        padding: 10px;
    }

    .food-info h3 {
        font-size: 11px;
    }

    .food-category {
        font-size: 8px;
    }

    .food-bottom {
        flex-wrap: wrap;
    }

    .add-btn {
        padding: 7px 9px;
    }

    .cart-row {
        gap: 8px;
    }

    .console-note {
        display: block;
        padding: 38px 7%;
    }

    .console-shortcut {
        display: inline-block;
        margin-top: 20px;
    }

    footer {
        padding: 18px 7%;
        gap: 12px;
        flex-direction: column;
    }
}

/* REDUCED MOTION ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        scroll-behavior: auto !important;
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}
