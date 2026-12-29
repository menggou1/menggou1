// A fixed seed keeps the landscape identical across builds.
export function landscape() {
  let seed = 215
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('\n')
  const round = Math.round
  function pine(x, y, h, fill) {
    return `<use href="#pine" fill="${fill}" transform="translate(${round(x)} ${round(y)}) scale(${(h / 100).toFixed(2)})"/>`
  }
  function forest(x1, x2, y, hill, color, size) {
    const n = round((x2 - x1) * 3 / size)
    const yAt = t => y + hill * t + 3 * Math.sin(11 * t)
    const ridge = repeat(n, i => `${round(x1 + (x2 - x1) * i / n)},${round(yAt(i / n))}`)
    return `<polygon fill="${color}" points="${x1},${y + 12} ${ridge} ${x2},${y + hill + 12}"/>` +
      repeat(n, i => pine(x1 + (x2 - x1) * i / n, yAt(i / n) + 3, size * (.4 + random()), color))
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 408">
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="#62516d"/><stop offset=".33" stop-color="#bc839d"/>
      <stop offset=".61" stop-color="#ffd1ba"/><stop offset="1" stop-color="#cd8c9d"/>
    </linearGradient>
    <radialGradient id="glow">
      <stop stop-color="#ffdfbd" stop-opacity=".7"/><stop offset="1" stop-color="#f9adad" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="lake" x2=".1" y2="1">
      <stop stop-color="#ffc4b8"/><stop offset=".45" stop-color="#b17d99"/><stop offset="1" stop-color="#634e69"/>
    </linearGradient>
    <linearGradient id="shade">
      <stop stop-color="#332831"/><stop offset=".39" stop-color="#332831"/>
      <stop offset=".47" stop-color="#332831" stop-opacity=".91"/>
      <stop offset=".61" stop-color="#332831" stop-opacity=".43"/>
      <stop offset=".77" stop-color="#332831" stop-opacity="0"/>
    </linearGradient>
    <path id="pine" d="M-1 0V-13L-20-10L-12-18L-17-17L-9-29L-17-26L-9-39L-13-37L-6-50L-11-48L-5-62L-9-60L-3-75L-5-74L0-100L5-71L3-73L9-58L5-61L11-46L7-49L14-36L10-37L17-25L11-28L19-16L13-18L21-10L1-13V0Z"/>
    <path id="star" d="M0-5Q0 0 4 0Q0 0 0 5Q0 0-4 0Q0 0 0-5" fill="#fff4da"/>
  </defs>
  <path fill="url(#sky)" d="M0 0h1200v408H0z"/>
  <ellipse fill="url(#glow)" cx="902" cy="166" rx="312" ry="160"/>
  ${repeat(105, () => `<circle cx="${round(465 + random()*735)}" cy="${round(random()*140)}" r="${(.3 + random()*.85).toFixed(1)}" fill="#fff3eb" opacity="${random().toFixed(2)}"/>`)}
  <use href="#star" x="692" y="60"/><use href="#star" x="1067" y="81"/><use href="#star" x="830" y="93"/>
  <circle cx="906" cy="151" r="45" fill="#ffedd4"/>
  <g fill="#ffdfcf" opacity=".38">
    <path d="M740 142l64-3 28-6 15 2 12-1 24 6 42 2zM998 108l49-4 19-4 27 4 38 2zM776 155h87l-45 3z"/>
    <path d="M904 172l57-4 32-6 17 2 14-2 48 7zM605 115l52-6 22-4 17 4 40 3z"/>
  </g>
  <path fill="#bc8196" d="M470 248L678 161 713 173 769 160 791 169 820 167 857 184 886 195 916 193 967 169 993 173 1048 146 1063 150 1090 134 1108 137 1145 118 1200 133V300H470Z"/>
  <path fill="#966781" d="M540 205L580 140 628 150 662 159 699 181 716 181 774 210 801 207 839 222 904 240 950 264H540Z"/>
  <path fill="#845e7a" d="M1200 119L1159 145 1115 151 1086 176 1050 182 1037 191 1009 197 954 225 908 231 826 266H1200Z"/>
  <path fill="#69516e" d="M1200 177L1160 179 1115 193 1070 218 1033 227 989 248 944 262H1200Z"/>
  <path fill="#654961" d="M300 124L510 145 575 184 660 209 700 225 784 242 859 264H400Z"/>
  <path fill="url(#lake)" d="M0 260h1200v148H0z"/>
  ${repeat(95, i => {
    const x = i < 50 ? 900 + (random() - .5)*95 : 630 + random()*520
    const y = 261 + random()*133
    return `<path d="M${round(x)} ${round(y)}h${round(random()*40 + 3)}" stroke="${i<50 ? '#ffdec3' : '#f3bbca'}" stroke-width="${random()>.7?2:1}" opacity="${(.12 + random()*.56).toFixed(2)}"/>`
  })}
  ${forest(966, 1208, 263, -39, '#57425c', 13)}
  <path fill="#57425c" d="M946 266L980 254 1200 217V275Z"/>
  ${forest(490, 813, 226, 50, '#49374d', 22)}
  <path fill="#49374d" d="M490 220L800 260 812 274 847 280 490 294Z"/>
  <g stroke="#563d50" fill="none" stroke-width="1.7" stroke-linecap="round">
    <path d="M746 125q6-1 10 4 1-6 8-8M777 110q4 0 6 3 2-4 6-5M778 137q4-1 7 2 0-3 4-5"/>
  </g>
  <path fill="#392d43" d="M1200 267L1120 287 1055 304 994 311 957 321 1124 331 1200 328Z"/>
  ${forest(1098, 1210, 305, -39, '#392d43', 46)}
  ${[[1000,318,36],[1014,316,50],[1027,313,32],[1096,309,74],[1113,314,60],[1141,305,120],[1168,302,100],[1190,297,148]].map(p=>pine(...p,'#392d43')).join('')}
  <g fill="#392d43">
    <path d="M1032 313v-23l15-17 37 1 9 22v17Z"/>
    <path d="M1071 278v-14h5v14"/>
    <path fill="#a36775" d="M1047 275l12 18h35l-12-18Z"/>
    <path fill="#ffd9a6" d="M1042 295h5v7h-5zM1048 295h5v7h-5zM1066 296h6v6h-6zM1078 296h6v6h-6z"/>
  </g>
  <path d="M1074 260c7-11-12-11 1-24" fill="none" stroke="#ffddd1" stroke-width="2" opacity=".35"/>
  <path fill="#322838" d="M350 408V253L555 279 659 320 734 355 817 389 918 408Z"/>
  ${repeat(38, i => pine(486+i*8,311+i*2.25,26+random()*80,'#322838'))}
  ${pine(610,340,175,'#322838')}${pine(671,372,144,'#322838')}
  <path fill="#2e2535" d="M965 408l81-30 65-11 89-39v80z"/>
  ${repeat(20,i=>pine(1070+i*7,393-i*2.1,20+random()*55,'#2e2535'))}
  ${pine(1166,391,140,'#2e2535')}${pine(1114,402,117,'#2e2535')}
  <path fill="url(#shade)" d="M0 0h1200v408H0z"/>
</svg>`
}
