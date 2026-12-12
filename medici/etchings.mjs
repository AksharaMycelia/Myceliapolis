// Two plates cut from the same circle. No visitor text enters the engraving.
const repeat = (n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const glass = `
  <path fill="#252439" d="M-34 -32 Q-33 11 -5 14 L-3 31 Q-3 36 -24 39 Q0 46 24 39 Q3 36 3 31 L5 14 Q33 11 34 -32 L13 -28 8 -21 4 -27 Q-18 -26 -34 -32Z"/>
  <path d="M-34 -32 Q0 -43 34 -32 M8 -21 L2 -12 6 -8 1 -2 M-20 39 Q0 36 20 39 M-7 16 Q0 19 7 16"/>
  <path fill="#a55749" d="M-30 -14 Q0 -9 30 -14 Q23 12 0 12 Q-23 12 -30 -14Z"/>
  <path d="M-30 -14 Q-16 -19 -2 -17 M8 -17 Q21 -17 30 -14 M-26 -25 Q-25 -20 -24 -19"/>
  <g stroke-width=".8">${repeat(10,i=>`<path d="M${-26+i*2} -11 q5 ${18-i*.5} ${22-i*2} 21"/>`)}</g>
  <path d="M10 -36 l7 -9 3 6 -10 3" fill="currentColor"/>`;
const tooth = `
  <path fill="#492c38" d="M-27 -27 Q-18 -41 -1 -31 Q19 -41 28 -25 C37 -9 23 -1 22 15 C20 38 12 46 9 27 Q1 -9 -6 18 C-12 45 -18 41 -21 19 C-23 5 -38 -11 -27 -27Z"/>
  <path d="M-17 -27 Q-10 -27 0 -22 T18 -27 M-23 -24 Q-28 -20 -26 -10 M-19 8 Q-17 18 -15 20 M14 21 Q15 16 14 8 M7 -30 L14 -31"/>
  <g stroke-width=".8">${repeat(10,i=>`<path d="M${10+i*1.4} ${-18-i*.37} q${7+i*.4} 6 ${1-i*.35} ${18+i*1.15}"/>`)}
  ${repeat(7,i=>`<path d="M${-29+i*1.25} -7 Q${-22+i*1.5} 2 ${-18+i} ${26-i*.5}"/>`)}</g>
  <path d="M-24 40 Q0 46 24 40 L28 32 M-24 40 L-28 32 M24 40 l-12 5 M-24 40 l12 5"/>`;
function branch(side){
  return `<g transform="scale(${side} 1)" stroke-width="1"><path d="M45 45 Q98 51 137 0 Q166 -34 177 2 C182 26 151 25 158 7 Q162 -1 169 6 M82 41 Q120 13 102 -29 Q89 -48 81 -34 Q77 -23 87 -25"/>
  ${repeat(7,i=>`<g transform="translate(${62+i*12} ${45-.91*i*i-1.6*i}) rotate(${-6-i*7})"><path d="M0 0 Q0 -14 15 -18 Q15 -7 0 0 M4 -5 L11 -13 M0 0 Q8 14 24 7 Q14 -2 0 0 M5 2 L18 7"/></g>`)}
  <path d="M144 -18 q-2 -17 -15 -20 q0 18 15 20 M127 -11 q-13 -11 -15 -25 q13 9 15 25"/>
  <g fill="currentColor">${repeat(5,i=>`<circle cx="${84+i*6}" cy="${10-i*6}" r="${1+i*.3}"/>`)}
  <path d="M135 -61 l2 10 7 2 -7 2 -2 10 -2 -10 -7 -2 7 -2Z"/></g></g>`;
}
export function plate(id){
  const box=document.createElement('div');
  box.innerHTML=`<svg class="engraving" viewBox="-190 -84 380 168" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
  <g opacity=".8">${branch(-1)}${branch(1)}</g>
  <circle r="55"/><circle r="59" stroke-width=".7"/><circle r="64" stroke-dasharray="1 5.283" stroke-width="2"/>
  ${repeat(48,i=>`<path transform="rotate(${7.5*i})" d="M0 -68 V-${i%4===0?81:i%2?70:74}" stroke-width="1"/>`)}
  ${repeat(6,i=>`<circle transform="rotate(${60*i})" cy="-49" r="2" fill="currentColor"/>`)}
  ${id==='rim'?glass:tooth}</svg>`;
  return box.firstElementChild;
}
