import { ARRIVE_KEY } from "./arriveKey";

// the other half of the "Click to grow" transition (clickToGrowWarp.js): the
// contact page opens under the yellow "Let's grow." screen it ended on, which
// then steps away in squares from the top left. An inline script, so it is up
// before the page's first paint rather than once the site's scripts arrive
// (which would flash the page first). It hangs off <html>, outside what React
// looks after. Any other visit to the page has no key set and does nothing.
const CURTAIN = `(function(){try{
var k=${JSON.stringify(ARRIVE_KEY)};if(sessionStorage.getItem(k)!=="1")return;sessionStorage.removeItem(k);
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var d=document,c=innerWidth<700?6:12,z=innerWidth/c,r=Math.ceil(innerHeight/z),h="",x,y;
for(y=0;y<r;y++)for(x=0;x<c;x++)h+='<i style="transition-delay:'+(160+(x+y)*18)+'ms"></i>';
var e=d.createElement("div");e.className="c2g-arrive";e.setAttribute("aria-hidden","true");
e.innerHTML='<div class="c2g-steps" style="grid-template:repeat('+r+','+z+'px)/repeat('+c+',1fr)">'+h+'</div><div class="c2g-word"><strong>Let\\u2019s grow.</strong><span>Tell us where you want to be</span></div>';
d.documentElement.appendChild(e);
requestAnimationFrame(function(){requestAnimationFrame(function(){e.classList.add("go");setTimeout(function(){e.remove()},600+(c+r)*18)})});
}catch(_){}})()`;

export default function ArrivalCurtain() {
  return <script dangerouslySetInnerHTML={{ __html: CURTAIN }} />;
}
