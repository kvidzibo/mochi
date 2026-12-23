(() => {
  let serial = 0;

  window.pet = function pet(mood = 'happy', outfit = '', wearer = window.memory?.profile()) {
    const scarf = window.scarfArt?.(wearer) || '';
    if (scarf && outfit === 'scarf') outfit = '';
    const id = `mochi${++serial}`;
    const paint = name => `url(#${id}-${name})`;
    const is = (...moods) => moods.includes(mood);
    const ink = '#744333';
    const cream = '#fff6de';
    const ginger = '#e77a37';
    const pink = '#ff9382';
    const gradient = (name, top, bottom) => `
      <linearGradient id="${id}-${name}" x2="0" y2="1">
        <stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/>
      </linearGradient>`;
    // Keep identical path commands so the clipping path and ink outline flex together.
    const facePath = (pose = '') => `M50 126 ${pose === 'ear-left'
      ? 'Q35 84 54 42 C60 21 73 24 94 32 Q125 42 153 62'
      : 'Q42 80 63 32 C71 9 83 11 104 22 Q134 37 153 62'} Q200 51 247 62 ${pose === 'ear-right'
      ? 'Q275 42 306 32 C327 24 340 21 346 42 Q365 84 350 126'
      : 'Q269 35 300 20 C319 11 330 13 338 34 Q357 84 350 126'} ${pose === 'cheek-right'
      ? 'Q363 150 357 170 Q364 174 351 187 Q363 191 349 203 C339 246 283 267 200 267'
      : 'Q368 150 368 172 Q377 175 366 188 Q377 192 360 205 C342 246 283 267 200 267'} ${pose === 'cheek-left'
      ? 'C117 267 61 246 51 203 Q37 191 49 187 Q36 174 43 170 Q37 150 50 126Z'
      : 'C117 267 58 246 40 205 Q23 192 34 188 Q23 175 32 172 Q32 150 50 126Z'}`;
    const face = facePath();
    const touchShapes = ['ear-left', 'ear-right', 'cheek-left', 'cheek-right'];
    const tail = 'M255 351 C326 396 390 340 367 293 C351 260 317 270 323 302';
    const tailArt = d => `
      <path d="${d}" stroke-width="53"/><path d="${d}" stroke="#ffb457" stroke-width="41"/>
      <path d="${d}" stroke="${ginger}" stroke-width="41" stroke-dasharray="12 24" stroke-linecap="butt"/>
      <path d="${d}" pathLength="100" stroke-dasharray="100 100" stroke-dashoffset="-91" stroke="${cream}" stroke-width="41"/>`;
    const mirror = 'translate(400 0) scale(-1 1)';
    const both = draw => `<g>${draw(false)}</g><g transform="${mirror}">${draw(true)}</g>`;
    const raised = right => is('dance') || (right && is('wave'));
    const worried = is('sad', 'scared', 'sick');
    const tilt = is('curious') ? -5 : is('silly', 'wave') ? 5 : is('sleepy', 'sad') ? -4 : 0;

    function eye(right) {
      if (is('sleepy', 'calm', 'sick')) return `
        <path d="M102 167 Q128 192 155 167 M106 171 l-6 2" fill="none" stroke-width="8"/>`;
      if (is('sneeze')) return '<path d="M111 155 L150 171 L110 181" fill="none" stroke-width="9"/>';
      if (is('laugh', 'proud', 'dance') || (right && is('silly'))) return `
        <path d="M103 175 Q127 132 153 175" fill="none" stroke-width="9"/>`;
      const wide = is('surprised', 'scared') || (!right && is('curious'));
      const gaze = is('curious') ? (right ? 5 : -5) : 0;
      // Four quarter arcs fold into the same curved seam above and below the pupil.
      const opening = wide
        ? 'M94 168 C94 146 110 129 129 129 C148 129 164 146 164 168 C164 190 148 207 129 207 C110 207 94 190 94 168Z'
        : 'M99 168 C99 149 112 134 129 134 C146 134 159 149 159 168 C159 187 146 202 129 202 C112 202 99 187 99 168Z';
      return `<g style="--eye-open:path('${opening}')">
        <clipPath id="${id}-eye${right}"><path class="mochi-blink" d="${opening}"/></clipPath>
        <g clip-path="${paint(`eye${right}`)}">
          <rect x="94" y="129" width="70" height="78" fill="#fffdf5" stroke="none"/>
          <g class="mochi-gaze${right ? ' mirrored' : ''}"><g transform="translate(${gaze} ${is('hungry') ? 5 : is('curious') ? -4 : 0})" stroke="none">
          <ellipse cx="132" cy="168" rx="27" ry="32" fill="${paint('iris')}"/>
          <ellipse class="mochi-pupil" cx="132" cy="164" rx="23" ry="26" fill="#36252b"/>
          <path d="M116 189 Q130 201 145 189" fill="none" stroke="#ffbd6b" stroke-width="3"/>
          <g transform="${right ? 'translate(264 0) scale(-1 1)' : ''}">
            ${is('love') ? '<path d="M132 183 C96 159 124 143 132 158 C142 143 167 159 132 183Z" fill="#ff7483"/>' : ''}
            <circle cx="121" cy="154" r="10" fill="white"/>
            <circle cx="144" cy="174" r="5" fill="white"/>
            <circle cx="117" cy="179" r="2.7" fill="#ffdeb2"/>
          </g>
        </g></g></g>
        <path class="mochi-blink" d="${opening}" fill="none" stroke-width="4"/>
        ${is('sad') ? '<path d="M108 191 Q92 212 108 213 Q123 210 108 191Z" fill="#99dfef" stroke="#5692ae" stroke-width="2"/>' : ''}
      </g>`;
    }

    function expression(right) {
      const brow = worried ? 'M105 132 Q126 129 137 115' :
        is('curious') && !right ? 'M109 115 Q126 100 142 112' : 'M112 121 Q124 111 138 117';
      return `
        <path d="${brow}" stroke="#945031" stroke-width="6" fill="none"/>
        <g class="kitten-cheek ${right ? 'right' : 'left'}">
          <ellipse cx="86" cy="204" rx="31" ry="16" stroke="none" fill="${paint('blush')}"/>
          <path d="M76 206 l3 -5 M87 206 l3 -5" stroke="${pink}" stroke-width="3.5"/>
          <path class="kitten-whiskers" d="M63 181 Q39 174 17 175 M62 195 Q34 193 12 202 M70 209 Q47 215 32 228" stroke-width="4" fill="none"/>
          <path class="kitten-fluff" opacity="0" d="M55 216 q8 10 18 10 m-9-6 q9 10 20 9"/>
        </g>
        <g class="kitten-eye">${eye(right)}</g>
        <path class="kitten-lid" visibility="hidden" d="M102 166 Q128 192 155 166 M106 170 l-6 2" fill="none" stroke-width="8"/>`;
    }

    function mouth() {
      if (is('sleepy')) return '<ellipse cx="200" cy="216" rx="8" ry="10" fill="#713339"/>';
      if (is('surprised', 'scared', 'sneeze')) return `<ellipse cx="200" cy="219" rx="${is('scared') ? 16 : 11}" ry="14" fill="#602e32"/>`;
      if (worried) return '<path d="M182 219 Q200 201 218 219" fill="none"/>';
      const open = is('happy', 'laugh', 'silly', 'dance', 'wave', 'love');
      const bottom = is('laugh', 'dance') ? 247 : 235;
      return `
        ${open ? `<path d="M177 213 Q200 204 223 213 C218 ${bottom + 7} 182 ${bottom + 7} 177 213Z" fill="#713339"/>
          <path d="M184 221 Q200 214 216 221 Q200 ${bottom + 8} 184 221Z" stroke="none" fill="${pink}"/>` : ''}
        ${is('silly', 'hungry') ? `<path d="M198 207 C193 245 232 243 221 212Z" fill="${pink}"/><path d="M211 214 l1 8" stroke="#cf5760" stroke-width="3"/>` : ''}
        <path d="M170 205 C175 217 193 217 200 202 C207 217 225 217 230 205" fill="#fff9e9"/>
        <path d="M200 192 V202"/>`;
    }

    const foreleg = `
      <path d="M119 275 Q110 310 134 349 C120 373 137 389 161 388 C189 389 202 371 186 351 L179 316" fill="${paint('fur')}"/>
      <path d="M125 302 Q163 307 128 316 M130 324 Q160 327 133 337" fill="#ffba69" stroke="none"/>
      <path class="kitten-fluff" opacity="0" d="M144 338 q6 8 15 8 m-13 1 q5 7 13 7"/>
      <path class="kitten-toes" d="M149 384 q-3 -8 2 -13 M166 385 q-3 -8 1 -14" fill="none" stroke="#dba979" stroke-width="4"/>
      <g class="kitten-pads" visibility="hidden" fill="${pink}" stroke="none">
        <ellipse cx="161" cy="367" rx="15" ry="7"/>
        <circle cx="147" cy="378" r="4"/><circle cx="161" cy="381" r="4"/><circle cx="175" cy="378" r="4"/>
      </g>`;

    function legs(right) {
      const side = right ? 'right' : 'left';
      return `<g class="kitten-hind ${side}">
        <path d="M138 313 C93 305 73 359 108 375 Q132 389 165 366Z" fill="${paint('orange')}"/>
        <path d="M126 346 C80 336 78 382 109 383 L146 382 Q161 358 126 346Z" fill="${paint('fur')}"/>
        <path d="M106 379 q-2 -8 4 -13" stroke="#dba979" stroke-width="4" fill="none"/>
      </g><g class="kitten-fore ${side}">
        ${raised(right) ? `<path class="kitten-raised" d="M151 321 Q80 331 48 267 L100 247 Q113 274 154 274" fill="${paint('fur')}"/>` : ''}
        <g${raised(right) ? ' class="kitten-neutral-leg" visibility="hidden"' : ''}>${foreleg}</g>
      </g>`;
    }

    function paw(right) {
      if (!raised(right)) return '';
      return `<g class="mochi-wave kitten-raised">
        <path d="M83 285 C55 299 23 264 37 246 Q35 226 54 226 Q67 208 81 222 Q104 218 104 245 Q112 271 83 285Z" fill="${cream}"/>
        <g fill="${pink}" stroke="none">
          <ellipse cx="72" cy="263" rx="16" ry="12"/><circle cx="51" cy="245" r="6"/>
          <circle cx="67" cy="236" r="6"/><circle cx="87" cy="241" r="6"/>
        </g></g>`;
    }

    function costumeBack() {
      if (outfit !== 'bee') return '';
      return both(() => `<path d="M160 287C130 224 68 208 47 243C22 286 94 319 147 316Z" fill="#c2eff3" stroke="#648c9d"/>
        <path d="M65 246Q111 253 143 294" fill="none" stroke="#fff"/>`);
    }
    function costumeBody() {
      if (outfit !== 'bee') return '';
      return `<path d="M133 274Q200 302 267 274L274 324Q200 351 126 324Z" fill="${paint('gold')}"/>
        <path d="M131 293Q200 318 269 293L271 309Q200 334 129 309Z" stroke="none" fill="#634249"/>`;
    }

    function accessory() {
      switch (outfit) {
        case 'bee': return `<g fill="${paint('gold')}">
          <path d="M174 71Q169 43 151 22M226 71Q231 43 249 22" fill="none"/>
          <circle cx="150" cy="21" r="12"/><circle cx="250" cy="21" r="12"/>
          <path d="M156 73Q200 52 244 73L242 87Q200 69 158 87Z"/></g>`;
        case 'moon wizard': return `<g stroke="#553e79">
          <path d="M139 85Q154 34 204 12Q238 1 271 17L235 35L257 86Z" fill="#9d80d6"/>
          <path d="M216 26Q199 39 215 54Q191 56 190 40Q190 26 216 26Z" fill="#ffde7c" stroke-width="3"/>
          <path d="M118 88Q190 67 259 79Q280 81 287 92Q299 108 260 105Q191 93 124 110Q99 112 118 88Z" fill="#7660b4"/>
          <path d="M138 93Q186 83 239 88" stroke="#c4a7f6" fill="none" stroke-width="5"/></g>`;
        case 'sea explorer': return `<g stroke="#34657f">
          <path d="M286 150Q315 135 320 105V91H339V120Q338 155 301 174Z" fill="#ffc85c"/>
          <path d="M98 150L56 143M301 150L343 143" stroke="#4d75a0" stroke-width="13"/>
          <path d="M86 155Q88 129 124 128Q157 126 177 144Q201 126 223 144Q241 127 274 128Q310 128 314 155L307 182Q298 205 269 203Q230 200 220 168Q200 155 178 168Q166 201 130 203Q95 204 89 180Z" fill="#99edec" fill-opacity=".28" stroke-width="9"/>
          <path d="M109 151L124 144M250 151L265 144" stroke="#fff" stroke-width="5"/></g>`;
        case 'flower': return `<g transform="translate(291 69) rotate(13)">
          <path d="M-12 6Q-46 15 -48 41Q-20 45 -6 19M12 6Q46 15 48 41Q20 45 6 19" fill="#69b795" stroke="#446e5e"/>
          <path d="M-13 -9C-29 -47 12 -51 15 -16C46 -36 62 0 26 10C50 45 15 55 1 25C-26 54 -50 23 -24 9C-60 -5 -39 -36 -13 -9Z" fill="#ff9bc6" stroke="#a75370"/>
          <circle r="16" fill="#ffc65d" stroke="#a75370"/><path d="M-5 -3l1 -1M5 0l1 -1M-1 7h1" stroke="#c78435" stroke-width="3"/></g>`;
        case 'bow': return `<g transform="translate(300 88) rotate(24)" stroke="#963f43">
          <path d="M0 0 Q-63 -66 -53 6 Q-49 47 0 6 Q52 46 55 2 Q59 -63 0 0Z" fill="${paint('berry')}"/>
          <path d="M-28 -5 L0 3 L27 -5" fill="none" stroke="#c64f52"/>
          <rect x="-13" y="-14" width="26" height="34" rx="10" fill="#ff9a88"/></g>`;
        case 'hat': return `<g transform="rotate(-9 200 65)">
          <path d="M129 67 C54 4 323 -9 274 65Z" fill="${paint('berry')}"/>
          <circle cx="197" cy="21" r="11" fill="#ffc962"/>
          <path d="M129 60 Q200 39 273 60 L267 79 Q200 62 134 79Z" fill="#e4615c"/>
          <path d="M148 41 Q159 33 178 31" fill="none" stroke="#ffc1a7"/></g>`;
        case 'crown': return `<g stroke="#995625">
          <path d="M149 77 L135 26 L171 43 L200 13 L229 43 L265 26 L251 77 Q200 65 149 77Z" fill="${paint('gold')}"/>
          <circle cx="135" cy="25" r="8" fill="#ffe075"/><circle cx="265" cy="25" r="8" fill="#ffe075"/>
          <path d="M200 39 l11 12 -11 11 -11 -11Z" fill="#ff827d" stroke-width="3"/></g>`;
        default: return '';
      }
    }

    const expressionName = ['happy','laugh','love','wave','silly','surprised','sleepy','proud','dance','calm','sick','sneeze','curious','scared','sad','hungry'].includes(mood) ? mood : 'happy';
    return `<svg xmlns="http://www.w3.org/2000/svg" id="${id}" class="kitten-art" data-expression="${expressionName}" viewBox="0 0 400 400" width="100%" height="100%">
      <defs>
        ${gradient('fur', '#fffdf1', '#ffe3b6')}
        ${gradient('orange', '#ffbf65', '#f69348')}
        ${gradient('ear', '#ef8379', '#ffc5a1')}
        ${gradient('iris', '#39242d', '#ba6b32')}
        ${gradient('mint', '#91eed0', '#3bab91')}
        ${gradient('gold', '#fff082', '#ffab26')}
        ${gradient('berry', '#ff9a89', '#ec515c')}
        <radialGradient id="${id}-coat" cx=".43" cy=".36" r=".63">
          <stop offset=".53" stop-color="#fffbeb" stop-opacity="0"/>
          <stop offset=".89" stop-color="#d97631" stop-opacity=".16"/>
          <stop offset="1" stop-color="#a14c26" stop-opacity=".31"/>
        </radialGradient>
        <radialGradient id="${id}-blush"><stop stop-color="#ff9785"/><stop offset="1" stop-color="#ff9785" stop-opacity="0"/></radialGradient>
        <clipPath id="${id}-face"><path class="kitten-silhouette" d="${face}"/></clipPath>
      </defs>
      <style>
        @keyframes ${id}Blink {
          0%,14%,15.6%,38%,45%,78%,79.7%,81%,82.5%,100% {d:var(--eye-open);stroke-width:4}
          14.5%,14.8%,40.4%,42%,78.5%,78.8%,81.5%,81.7% {
            d:path('M103 167 C111 174 120 178 129 178 C138 178 147 174 155 167 C147 174 138 178 129 178 C120 178 111 174 103 167Z');stroke-width:7
          }
        }
        @keyframes ${id}Breathe {to{transform:translateY(${is('dance') ? -2 : 3}px) rotate(${is('dance') ? 3 : 0}deg)}}
        @keyframes ${id}Tail {to{transform:rotate(-12deg)}}
        @keyframes ${id}Wave {to{transform:translate(-9px,-9px) rotate(12deg)}}
        @media (prefers-reduced-motion:no-preference){
          #${id} .kitten-silhouette {
            --kitten-face-rest:path('${face}');
            ${touchShapes.map(name => `--kitten-${name}:path('${facePath(name)}');`).join('\n            ')}
          }
          #${id} .mochi-blink {animation:${id}Blink 16s ease-in-out ${[0, -4, -9][serial % 3]}s infinite}
          body:not(.quiet) .hero > #${id} .mochi-pupil {
            transform-origin:132px 164px;
            transform:scale(calc(1 + .055 * max(var(--look-x,0), -1 * var(--look-x,0), var(--look-y,0), -1 * var(--look-y,0))));
            transition:transform .32s ease-out
          }
          body:not(.quiet) .hero[data-touch] > #${id} .mochi-pupil {transform:scale(1.09)}
          #${id} .mochi-head {transform-origin:200px 260px;animation:var(--kitten-head-motion, ${id}Breathe ${is('dance') ? .44 : 2.1}s ease-in-out infinite alternate)}
          #${id} .mochi-tail {transform-origin:var(--kitten-tail-origin, 308px 354px);animation:var(--kitten-tail-motion, ${id}Tail 1.55s ease-in-out infinite alternate)}
          #${id} .mochi-wave {transform-origin:72px 263px;animation:${id}Wave .45s ease-in-out infinite alternate}
        }
      </style>
      <g class="kitten-rig" stroke="${ink}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
        <g class="mochi-tail" fill="none">${tailArt(tail)}</g>
        ${costumeBack()}
        <path class="kitten-torso" d="M144 229 C81 318 120 378 200 378 C280 378 319 318 256 229Z" fill="${paint('fur')}"/>
        <ellipse class="kitten-belly" cx="200" cy="330" rx="48" ry="39" fill="#fff9e8" stroke="none"/>
        ${costumeBody()}
        ${both(legs)}
        <path class="kitten-fluff kitten-chest" opacity="0" d="M185 329 q5 10 15 10 q-3-4-3-7 q8 7 16 2 M190 350 q6 6 13 6"/>
        ${outfit === 'scarf' ? `<path d="M246 262 Q296 283 297 344 L254 353 Q260 298 226 274Z" fill="${paint('berry')}"/>
          <path d="M259 333 l33 -7" stroke="#ffd38b" stroke-width="10"/>` : ''}
        <path d="M123 240 Q200 264 277 240 Q298 273 261 281 Q200 303 139 281 Q102 273 123 240Z" fill="${paint(outfit === 'scarf' ? 'berry' : 'mint')}"/>
        <g class="kitten-bell" stroke="#975325" stroke-width="4.5">
          <circle cx="202" cy="305" r="22" fill="#9e4727" opacity=".16" stroke="none"/>
          <circle cx="200" cy="299" r="21" fill="${paint('gold')}"/>
          <path d="M184 297 Q200 302 216 297" fill="none" stroke="#dc8a22" stroke-width="3"/>
          <circle cx="200" cy="305" r="5" fill="#985729"/><path d="M200 306 V318"/>
          <path d="M188 295 q2 -6 9 -7" fill="none" stroke="#fffacd"/>
        </g>
        ${scarf}<g class="kitten-wrap" visibility="hidden" fill="none">${tailArt('M278 327 C339 340 321 379 277 382 C245 385 219 376 211 369')}</g>
        <g class="kitten-neck"><g class="mochi-head"><g transform="rotate(${tilt} 200 151)">
          <path d="M101 247 Q200 281 299 247 Q207 302 101 247" fill="#773b24" opacity=".19" stroke="none"/>
          <g clip-path="${paint('face')}" stroke="none">
            <rect width="400" height="270" fill="${paint('fur')}"/>
            <ellipse cx="200" cy="157" rx="168" ry="101" fill="${cream}"/>
            <path d="M0 0 H208 C201 110 155 134 92 144 Q46 149 22 178 H0Z M235 0 H400 V153 C362 153 305 137 278 109 Q251 83 235 0Z" fill="${paint('orange')}"/>
            <path d="M144 52 Q172 125 163 53 M174 51 Q190 100 190 51 M48 119 Q110 107 37 138 M275 70 Q265 108 302 70" fill="${ginger}"/>
            <rect width="400" height="270" fill="${paint('coat')}"/>
            ${both(right => `<g class="kitten-ear ${right ? 'right' : 'left'}">
              <path class="kitten-ear-color" d="M66 111 Q65 74 81 40 Q106 50 131 78 Q95 85 66 111Z" fill="${paint('ear')}" stroke="#ae592f" stroke-width="4.5"/>
              <path d="M58 64 Q72 -1 102 31 M103 111 Q116 106 122 100" stroke="#ffefb4" opacity=".58" stroke-width="5" fill="none"/>
              <path d="M64 107 L76 85 L79 96 L96 80 L94 95 L110 92 L75 115Z" fill="#ffda99"/>
            </g>`)}
          </g>
          <path class="kitten-silhouette" d="${face}" fill="none" stroke-width="7"/>
          <g class="kitten-face">
          <ellipse cx="200" cy="207" rx="49" ry="34" fill="#fff9e9" stroke="none"/>
          ${both(expression)}
          <g stroke-width="5"><g class="kitten-mouth">${mouth()}</g>
            <g class="kitten-yawn" visibility="hidden">
              <ellipse cx="200" cy="220" rx="24" ry="25" fill="#713339"/>
              <path d="M185 228 Q200 217 215 228 Q200 244 185 228Z" fill="${pink}" stroke="none"/>
            </g>
            <path class="kitten-lick" visibility="hidden" d="M194 207 Q203 202 212 210 C218 228 195 235 194 207Z" fill="${pink}"/>
            <g class="kitten-nose">
              <path d="M188 189 C188 181 212 181 212 189 Q211 195 200 199 Q189 195 188 189Z" fill="${pink}" stroke-width="4"/>
              <path d="M194 188 h5" stroke="#ffd7bb" stroke-width="3"/>
            </g>
          </g>
          ${outfit === 'sea explorer' ? accessory() : ''}
          </g>
          ${outfit !== 'sea explorer' ? accessory() : ''}
        </g></g></g>
        ${both(paw)}
        <g class="kitten-wash" visibility="hidden">${foreleg}</g>
      </g>
    </svg>`;
  };
})();
