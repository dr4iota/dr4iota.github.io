import{d as N,a as L,i as Se,t as Me,b as W,e as C,f as Bt,g as H,h as Te,j as at,D as Ht,k as B,l as Ge,m as A,n as K,F as qt,B as te,o as it,C as ke,w as Vt,W as Kt,p as Xt,q as Yt,s as jt,u as st,v as Qt,x as Jt,y as Zt,z as er,A as tr,r as rr,E as nr,G as or,H as se,I as ar,J as lt,K as ir,L as sr,P as lr,M as cr,N as ur,O as hr,Q as dr,R as fr,S as ze,T as Be,U as re}from"./driota-tiling-base-CPWs5gU5.js";import{r as c,j as E}from"./react-vendor-Dj1QuSz7.js";import{B as mr,E as pr,F as He,G as qe,O as wr,H as gr,J as yr,K as xr}from"./driota-common-view-DTZwEc02.js";import{c as Ve}from"./other-BuIRpJgx.js";import"./driota-common-base-By5npcfA.js";import{u as vr,I as br}from"./driota-render-view-v04YRiG0.js";import{L as Sr}from"./driota-coloring-base-BMBx1MFH.js";import{D as Ke,R as Xe,U as Ye,c as ne,f as Mr,u as Tr,b as oe,S as kr,B as Er,a as xe,V as ve}from"./three-Dv-rA5tM.js";import{P as Rr,B as Cr,a as Ar,T as Ir,O as Fr,r as _r,b as Pr,c as Or,d as Lr,p as Dr,t as Nr,s as $r,w as Ur,e as Wr,f as Gr}from"./driota-coloring-view-Bi9X108B.js";import"./driota-picture-base-BsNuoH9v.js";const zr=`
uniform vec3 tintPrimary;
uniform vec3 tintSecondary;
uniform vec3 tintTertiary;
uniform vec3 inkColor;
uniform float inkWidth;
// The Rim's widths are in the screen's pixels; an export, drawn at another size, multiplies
// them by its pixels per screen pixel, so its rims are as wide a share of the picture.
uniform float rimScale;
uniform sampler2D motifTexture;
/**
 * Guide lines, 0 while exploring and 1 while drawing.
 *
 * A **uniform**, deliberately, where a motif style is a shader variant. Two reasons:
 * entering drawing mode must not stall on a shader compile, and every pixel takes
 * the same branch on the same frame, so there is no divergence to pay for. The
 * per-pixel cost a style variant avoids is the cost of code that is *never* used;
 * this code is used, half the time.
 */
uniform float guideStrength;
/**
 * Where the painted layer lives: 0 for the fundamental triangle, 1 for the whole tile.
 *
 * A uniform, like the guides, because switching must not stall on a compile — and
 * because it is a property of the *drawing*, not of the style, so it would otherwise
 * multiply the shader matrix by two for a difference of one texture lookup.
 */
uniform float motifOnTile;
/**
 * The shape the coloring is made on (ADR-0034 §7, "Shape and regions"): 0 a
 * whole tile; 1 a fundamental triangle; 2 a triangle cut in two parts, the one at a corner
 * and the rest. Everything a region does is by its shape: its texture's frame, and the edge
 * its Shade and Rim follow (the tile's, the triangle's mirrors, the cut).
 */
uniform float shapeKind;
/**
 * Whether the shapes are in two regions: every other tile (the checkerboard, where the
 * tiling has one) or every other triangle. A cut triangle is always its two parts.
 */
uniform float regionSplit;
/**
 * The cut. A fundamental triangle is a right triangle: the tile's center, its edge's
 * midpoint (the right angle) and its vertex. The cut runs between the two sides leaving a
 * corner, and its part is the one at that corner: \`x\` says which corner (0 the tile's
 * center, 1 its vertex), \`y\` how far along the side toward the edge's midpoint the cut
 * reaches (0 to 1), \`z\` how far along the side toward the other corner. From the center
 * those are a leg and the hypotenuse, and the mirrors close the cut into a star of those
 * two radii (a polygon where they match). \`w\` bends it on the corner's angle bisector:
 * how many times as far out it reaches there as a straight cut does (0 or 1, straight), so
 * each triangle may have a point of its own, midway between its two mirrors, and the
 * mirrors close those into twice as many.
 */
uniform vec4 cutShape;

struct MotifChart {
  // Distance out from the primary (highest-symmetry) corner, 0 there and 1 on the
  // far wall. Its level sets close into polygons under the corner's stabilizer.
  float t;
  // Distance off the angle bisector. Skewing \`t\` by this is what turns a band
  // into a point.
  float across;
  // Distance to the nearest wall, which vanishes exactly on the domain boundary.
  float wall;
  // Barycentric-style weights, **primary first** — \`bary.x\` is the weight at the
  // highest-symmetry corner in both chart shapes, so a style that keys off it puts
  // its focal point in the same place either way. Equivalently \`bary.x == 1.0 - t\`.
  vec3 bary;
  // One screen pixel, in \`wall\`'s units.
  float aa;
  /**
   * Distance to the tile's **own edge** — the polygon's boundary, as against the
   * mirrors that cut across it. Emitted per scene by the chart, which knows which
   * weight plays that role: the face centre leads the ordering for {7,3} but the
   * vertex leads for its dual {3,7}.
   */
  float tile;
  /**
   * Which of two colours this *tile* takes, or −1 where the tiling admits no
   * two-colouring at all — {7,3}, {3,7} and p6m among them, all having an odd number
   * of tiles around a vertex. A style that colours tiles must handle the −1 rather
   * than pretend.
   */
  float cell;
  // 1.0 in a mirror-image tile, 0.0 otherwise. The general form of "alternately
  // filled": a two-coloring of the *tiles* needs the face adjacency graph to be
  // bipartite, which a hexagonal or heptagonal tiling is not, but handedness
  // alternates across every mirror in any reflection group — so this always exists
  // and always looks like a checkerboard.
  float parity;
  // Where this point sits in the painted motif's texture, drawing on the triangle.
  vec2 uv;
  /** The same point in *tile* coordinates, for a drawing made on the whole tile. */
  vec2 tileUv;
  /** One pixel, in \`tile\`'s units — the tile edge's own antialiasing width. */
  float tileAa;
};

MotifChart motifChart(vec3 chart, float parity, float cellColor, vec2 tileUv,
    float pixel) {
  MotifChart g;
  g.parity = parity;
  g.tileUv = tileUv;
  g.tile = tileEdge(chart);
  g.cell = cellColor;
#ifdef CHART_SQUARE
  // Two axes, four walls: distance to the nearest is the smaller of each
  // coordinate and its complement. \`t\` measures out from the primary corner in
  // the Chebyshev sense, so its level sets close into concentric rectangles under
  // reflection, the way the simplex chart's close into polygons.
  float hi = max(chart.x, chart.y);
  float lo = min(chart.x, chart.y);
  g.t = 1.0 - lo;
  g.across = abs(chart.x - chart.y);
  g.wall = min(min(chart.x, 1.0 - chart.x), min(chart.y, 1.0 - chart.y));
  // Primary first, which for a square chart means \`lo\` — the weight that reaches 1
  // at the corner \`t\` measures out from. The reverse order is the one
  // \`chartToMotif\` uses for the square↔simplex *transfer*, and it belongs there, not
  // here: transfer cares which corner maps to which, shading cares which corner is
  // the focal one. Getting this backwards puts the \`chart\` style's blot on the
  // opposite corner from the simplex case, which is how it was caught.
  g.bary = vec3(lo, hi - lo, 1.0 - hi);
  g.uv = chart.xy;
#else
  g.t = 1.0 - chart.x;
  g.across = abs(chart.y - chart.z);
  g.wall = min(min(chart.x, chart.y), chart.z);
  g.bary = chart;
  g.uv = chart.yz;
#endif
  // Analytic, not a screen derivative — see wallGradient. A pixel's worth of chart
  // weight, for the wall the point is nearest and for the tile's own edge.
  g.aa = max(pixel * wallGradient(chart), 1.0e-6);
  g.tileAa = max(pixel * tileGradient(), 1.0e-6);
  return g;
}

/**
 * The fundamental domain's boundary, drawn while drawing.
 *
 * These are the group's own mirror lines — the grid lines of this drawing surface,
 * and unlike a paper grid they are not a convenience laid over the work but the
 * thing that actually decides where a mark reappears. Shown only in drawing mode and
 * never saved: they are scaffolding, not artwork, which is exactly the distinction
 * the procedural styles do *not* make.
 *
 * Drawn from \`wall\` rather than from the individual weights, because \`wall\` is
 * correct on both chart shapes: on a square chart the weights' zero sets include the
 * diagonal, which is a real mirror in \`p4m\` and not one in \`pmm\`, so a guide built
 * from them would lie half the time.
 */
vec3 domainGuides(vec3 color, MotifChart g) {
  if (guideStrength <= 0.0) return color;
  float line = 1.0 - smoothstep(0.0, g.aa * inkWidth * 2.5, g.wall);
  // A cool, unsaturated line: legible on paper, on ink, and on every palette,
  // without reading as part of the drawing.
  vec3 guide = mix(tintSecondary, inkColor, 0.35);
  return mix(color, guide, line * guideStrength * 0.7);
}
`,Br={shapes:"colorPalette(palettePosition(t, 0.0))",alternate:"interiorFill(t)"},Hr={shapes:"(shapeKind > 1.5 ? 1.0 - edges.w : 1.0 - edges.x)",alternate:"(shapeKind > 1.5 ? edges.w / max(edges.w + edges.x, 1.0e-6) : 1.0 - edges.x)"};function qr(e){return`
uniform float ${e}Along;
uniform float ${e}TextureFrame;
uniform vec4 ${e}FrameRuleA;
uniform vec4 ${e}FrameRuleB;
uniform float ${e}FrameRuleMirrored;
uniform vec4 ${e}RimWidths;

vec3 ${e}RegionColor(MotifChart g, vec2 frame, float frameStep, float frameMirrored,
    vec4 edges, vec4 edgeSteps) {
  float along = ${e}Along;
  float t = along > 1.5 ? 1.0 - edges.y : along > 0.5 ? 1.0 - edges.z : ${Hr[e]};
  vec3 color = ${Br[e]};
  if (${e}TextureKind != 0) {
    vec2 w = frame;
    if (${e}TextureFrame < 0.5) {
      w = frameSector(frame, 1.0);
    } else if (${e}TextureFrame > 1.5) {
      w = frameSector(frameMirrored > 0.5 ? vec2(frame.x, -frame.y) : frame, 0.0);
    }
    color = blendLayer(color, ${e}TextureAt(w, frameStep), ${e}TextureBlend,
      ${e}TextureMix);
  }
  // The overlay, by the kinds of edge that count for this region (a width of 0 is one that
  // doesn't): Shade by the nearest of them, Rim along each at its own width.
  vec4 widths = ${e}RimWidths;
  vec4 shade = ${e}Shade;
  vec4 rim = ${e}Rim;
  if (shade.x > 0.5 || rim.x > 0.5) {
    float nearest = 1.0;
    float nearestStep = 1.0;
    float cover = 0.0;
    for (int i = 0; i < 4; ++i) {
      if (widths[i] <= 0.0) continue;
      if (edges[i] < nearest) {
        nearest = edges[i];
        nearestStep = edgeSteps[i];
      }
      cover = max(cover, rimCover(rim.y * widths[i] * rimScale, edges[i], edgeSteps[i],
        OVERLAY_SHARED));
    }
    if (shade.x > 0.5) {
      color = overlayTint(color, shade.x, ${e}ShadeColor,
        shade.w * shadeCover(shade.y, shade.z, nearest, nearestStep, OVERLAY_SHARED));
    }
    if (rim.x > 0.5) color = overlayTint(color, rim.x, ${e}RimColor, rim.z * cover);
  }
  return color;
}
`}const Y=["shapes","alternate"],Vr=`
${Y.map(qr).join(`
`)}
vec3 motif(vec3 chart, float parity, float cellColor, vec2 tileUv, float pixel,
    vec2 frameIn) {
  MotifChart g = motifChart(chart, parity, cellColor, tileUv, pixel);
  // The distances to each kind of edge (the tile's own, the mirror through the edge's
  // midpoint, the mirror through the vertex, the cut), one pixel of each, which region this
  // pixel is in, and how far its seam with the other.
  vec3 roles = chartRoles(chart);
  vec3 rates = chartRoleGradients();
  vec4 edges = vec4(roles, 1.0);
  vec4 edgeSteps = vec4(max(pixel * rates, vec3(1.0e-6)), 1.0);
  float seam = edges.x;
  float seamStep = edgeSteps.x;
  float second = 0.0;
  if (shapeKind > 1.5) {
    // The weights toward the two corners the cut's ends run to: \`u\` along the side to
    // the edge's midpoint, \`v\` along the other. A straight cut is where u / a + v / b is
    // 1. A bent one is two such lines meeting on the corner's angle bisector, where the
    // distances to its two sides are equal (a weight is a distance over its rate, so there
    // v = k u), pushed out along it by the bend: each line holds on its own side of there.
    bool atVertex = cutShape.x > 0.5;
    float u = roles.z;
    float v = atVertex ? roles.x : roles.y;
    float rateU = rates.z;
    float rateV = atVertex ? rates.x : rates.y;
    float a = max(cutShape.y, 1.0e-3);
    float b = max(cutShape.z, 1.0e-3);
    float k = rateV / rateU;
    // Where the straight cut meets the bisector, then the bend's multiple of it.
    float bend = cutShape.w > 0.0 ? cutShape.w : 1.0;
    float uB = bend / (1.0 / a + k / b);
    float vB = k * uB;
    vec2 slope = v <= k * u ? vec2(1.0 / a, (1.0 - uB / a) / vB)
      : vec2((1.0 - vB / b) / uB, 1.0 / b);
    float inside = 1.0 - (slope.x * u + slope.y * v);
    second = inside < 0.0 ? 1.0 : 0.0;
    edges.w = abs(inside);
    // One pixel of that. The two weights don't run the same way, so less than their sum.
    edgeSteps.w = max(0.7 * pixel * (abs(slope.x) * rateU + abs(slope.y) * rateV), 1.0e-6);
    seam = edges.w;
    seamStep = edgeSteps.w;
  } else if (shapeKind > 0.5) {
    seam = g.wall;
    seamStep = g.aa;
    if (regionSplit > 0.5) second = parity;
  } else if (regionSplit > 0.5) {
    second = step(0.5, g.cell);
  }
  bool two = shapeKind > 1.5 || regionSplit > 0.5;
  // The tile's frame, for a texture: found once for the pixel, whichever region reads it
  // (both go by the one rule, the shape's), and only where one does. Each region's code
  // stands once in the shader too: a compiler inlines every call, and four copies of two
  // regions, each with its own fold, took many times as long to compile.
  vec2 frame = frameIn;
  float frameStep = pixel;
  float frameMirrored = 0.0;
  if (shapesTextureKind != 0 || alternateTextureKind != 0) {
    bool own = shapesTextureKind != 0;
    frame = tileFrame(frameIn, pixel, own ? shapesFrameRuleA : alternateFrameRuleA,
      own ? shapesFrameRuleB : alternateFrameRuleB,
      own ? shapesFrameRuleMirrored : alternateFrameRuleMirrored, frameStep, frameMirrored);
  }
  // Within a pixel of the seam the two regions' colors meet at their mean, so the seam is
  // smooth with no line drawn on it. The other's is taken at this pixel's own place, which
  // is near enough over one pixel.
  bool onSeam = two && seam < seamStep;
  bool inSecond = second > 0.5;
  vec3 first = vec3(0.0);
  vec3 alternate = vec3(0.0);
  if (!inSecond || onSeam) {
    first = shapesRegionColor(g, frame, frameStep, frameMirrored, edges, edgeSteps);
  }
  if (inSecond || onSeam) {
    alternate = alternateRegionColor(g, frame, frameStep, frameMirrored, edges, edgeSteps);
  }
  vec3 color = inSecond ? alternate : first;
  if (onSeam) {
    vec3 other = inSecond ? first : alternate;
    color = mix(0.5 * (color + other), color, smoothstep(0.0, seamStep, seam));
  }
  vec4 painted = texture2D(motifTexture, mix(g.uv, g.tileUv, motifOnTile));
  color = mix(color, painted.rgb, painted.a);
  // Above the ink, not below it: a guide you cannot see through your own marks stops
  // guiding exactly when the drawing gets dense enough to need it.
  color = domainGuides(color, g);
  return color;
}
`,ct=[zr,Vr].join(`
`),Kr={tintPrimary:[.972,.945,.886],tintSecondary:[.42,.6,.74],tintTertiary:[.6,.29,.16],inkColor:[.1,.11,.15],background:[.98,.98,.98],inkWidth:1.4},Xr={tintPrimary:[.11,.14,.2],tintSecondary:[.32,.52,.62],tintTertiary:[.86,.66,.36],inkColor:[.91,.93,.96],background:[.06,.08,.14],inkWidth:1.4};function Yr(e){return e==="dark"?Xr:Kr}function ut(e){const t=N(L(e),ke),r=A(e,H(t));return{center:t,turn:2*Math.atan2(r.a.im,r.a.re)}}const jr=e=>A(K(e.turn),L(H(e.center))),Qr=1e-9,ce=e=>e.place&&1-W(e.place.center)>Qr?e.place:ut(e.pose),ht=e=>Math.atan2(Math.sin(e),Math.cos(e));function Jr(e){return ht(ce(e).turn)}function Zr(e,t,r,n){if(!Number.isFinite(t)||t===0)return e;const o=ce(e),a=B(A(K(t),e.pose));return{...le(e,a,r?.(a)??a,n),place:{center:o.center,turn:ht(o.turn+t)}}}function le(e,t,r,n){if(t===r)return{...e,pose:r};const o=A(L(r),t);return{...e,pose:r,mark:N(o,e.mark),...n?{frameStart:n(e.frameStart??qt,o)}:{}}}const en={center:{x:0,y:0},scale:1},tn=.5,dt=C(tn,0),ft=40;function Ee(e,t=1,r=G){const n={minScale:wt(e,t,r),maxScale:ft},o=pt(e,t),a=e==="halfplane"?{center:{x:0,y:Ce(t).y},scale:1}:{center:{x:0,y:0},scale:o};return{window:Ie(e,a,t,r),limits:n}}function mt(e,t=1,r=G){return{pose:Ht,window:Ee(e,t,r).window,mark:dt}}const O=.9999;function Re(e,t){return C(t[0]/e.scale+e.center.x,t[1]/e.scale+e.center.y)}function ue(e,t,r,n=1){const o=Re(r,t);if(!Se(e,o,{aspect:n}))return null;const a=Me(e,o,{aspect:n});return W(a)<O*O?a:null}function je(e,t,r,n=1){const o=Re(r,t);if(!Se(e,o,{aspect:n}))return null;const a=Me(e,o,{aspect:n}),i=W(a);if(i<O*O)return a;const s=Math.sqrt(i);return s>0?C(a.re*(O/s),a.im*(O/s)):a}function rn(e,t){return[(t.re-e.center.x)*e.scale,(t.im-e.center.y)*e.scale]}function nn(e,t,r,n=1){const o=ue(t,r,e.window,n);return o?N(L(e.pose),o):null}const G=.3;function Ce(e){return e>=1?{x:e,y:1}:{x:1,y:1/e}}function Ae(e,t){switch(e){case"poincare":case"klein":case"square":return{xMin:-1,xMax:1,yMin:-1,yMax:1};case"rect":{const r=it(t),n=r.aspect>=1?r.aspect:1,o=r.aspect>=1?1:1/r.aspect;return{xMin:-n,xMax:n,yMin:-o,yMax:o}}case"hband":return{xMin:-1/0,xMax:1/0,yMin:-te,yMax:te};case"vband":return{xMin:-te,xMax:te,yMin:-1/0,yMax:1/0};case"halfplane":return{xMin:-1/0,xMax:1/0,yMin:0,yMax:1/0}}}function pt(e,t=1){const r=Ce(t),n=Ae(e,t),o=(n.xMax-n.xMin)/2,a=(n.yMax-n.yMin)/2;let i=1/0;return Number.isFinite(o)&&(i=Math.min(i,r.x/o)),Number.isFinite(a)&&(i=Math.min(i,r.y/a)),Number.isFinite(i)?i:1}function wt(e,t=1,r=G){const n=Ae(e,t);return Number.isFinite(n.xMax-n.xMin)||Number.isFinite(n.yMax-n.yMin)?pt(e,t)/(1+Math.max(G,r)):gt}const gt=.2;function Ie(e,t,r=1,n=G){const o=Math.max(G,n),a=Math.max(t.scale,wt(e,r,o)),i=Ce(r),s=Ae(e,r),f=i.x/a,m=i.y/a,u=(p,x,y,d)=>{const w=o*x;return!Number.isFinite(y)&&!Number.isFinite(d)?p:Number.isFinite(y)?Number.isFinite(d)?d-y<=2*x?(y+d)/2:Math.min(Math.max(p,y+x-w),d-x+w):Math.max(p,y+x-w):Math.min(p,d-x+w)},l=u(t.center.x,f,s.xMin,s.xMax),h=u(t.center.y,m,s.yMin,s.yMax);return a===t.scale&&l===t.center.x&&h===t.center.y?t:{center:{x:l,y:h},scale:a}}function Qe(e,t,r=1,n=G){const o=Ie(t,e.window,r,n);return o===e.window?e:{...e,window:o}}function Je(e,t,r,n,o,a,i,s){const f=Math.min(a.maxScale,Math.max(a.minScale,e.scale*o)),m=Re(e,r),u={x:m.re-n[0]/f,y:m.im-n[1]/f},l=C(u.x,u.y);return!Se(t,l,{aspect:i})||W(Me(t,l,{aspect:i}))>O*O?null:Ie(t,{center:u,scale:f},i,s)}function on(e,t,r,n={}){const o=n.limits??Ee(r).limits,a=n.aspect??1,i=n.margin??G;switch(t.kind){case"reset":return n.home??mt(r);case"pan":{if(t.last){const P=B(e.pose),q=n.reduce?.(P)??P;return le(e,P,q,n.carryFrame)}const s=je(r,t.from,e.window,a),f=je(r,t.to,e.window,a);if(!s||!f)return e;const m=ce(e),u=N(H(m.center),Ge(s,-m.turn)),l=Ge(f,-m.turn),h=C(l.re*u.re-l.im*u.im,l.re*u.im+l.im*u.re),p=C(u.re-l.re,u.im-l.im),x=1-W(h);if(!(x>1e-12))return e;const y=C((p.re+h.re*p.re+h.im*p.im)/x,(p.im+h.im*p.re-h.re*p.im)/x);if(!(W(y)<1))return e;const d=m.center,w=B({a:C(1-(y.re*d.re+y.im*d.im),-(y.im*d.re-y.re*d.im)),b:C(d.re-y.re,d.im-y.im)}),T=A(K(m.turn),A(w,K(-m.turn))),v=B(A(T,e.pose)),M={center:y,turn:m.turn},I=n.reduce?.(v)??v;return{...le(e,v,I,n.carryFrame),place:M}}case"frame":{if(t.last)return e;const s=Je(e.window,r,t.from,t.to,t.scale,o,a,i);return s?{...e,window:s}:e}case"zoom":{const s=Je(e.window,r,t.anchor,t.anchor,t.scale,o,a,i);return s?{...e,window:s}:e}}}const an=1/8;function me(e){const t=e%(2*Math.PI);return t>Math.PI?t-2*Math.PI:t<=-Math.PI?t+2*Math.PI:t}function sn(e,t,r){const n=ue(t,[0,0],e.window,r);if(!n)return null;const o=N(e.pose,e.mark),a=N(L(H(n)),o);return Te(a)<1e-12?null:{center:n,angle:at(a)}}function ln(e,t,r={}){const n=r.aspect??1,o=N(e.pose,e.mark);if(W(o)>=O*O)return null;const a=Bt(t,o,{aspect:n});return!Number.isFinite(a.re)||!Number.isFinite(a.im)?null:rn(e.window,a)}function cn(e,t,r,n={}){const o=n.aspect??1,a=sn(e,t,o);if(!a)return 0;const i=ue(t,r,e.window,o);if(!i)return 0;const s=N(L(H(a.center)),i);if(Te(s)<1e-9)return 0;const f=at(s),m=n.step??0;if(m>0){const u=n.tolerance??m*an,l=Math.round(f/m)*m;if(Math.abs(me(f-l))<u)return me(l-a.angle)}return me(f-a.angle)}function un(e,t,r,n=1,o,a){const i=ue(r,[0,0],e.window,n);if(!i)return e;const s=H(i),f=A(s,A(K(t),L(s))),m=B(A(f,e.pose)),u=o?.(m)??m,l=ut(A(f,jr(ce(e))));return{...le(e,m,u,a),place:l}}function hn(e){const t=L(e.pose);return{camA:[t.a.re,t.a.im],camB:[t.b.re,t.b.im]}}function dn(e,t){return{center:[e.center.x,e.center.y],viewWidth:t.worldWidth/e.scale,viewHeight:t.worldHeight/e.scale}}function fn(e){const t=W(e.a),r=t>0?C((e.b.re*e.a.re+e.b.im*e.a.im)/t,(e.b.im*e.a.re-e.b.re*e.a.im)/t):ke;let n=2*Math.atan2(e.a.im,e.a.re);for(;n>Math.PI;)n-=2*Math.PI;for(;n<=-Math.PI;)n+=2*Math.PI;return{turn:n,move:r}}function mn(e,t,r){if(r<=0)return e;if(r>=1)return t;const n=A(t,L(e)),{turn:o,move:a}=fn(n),i=Te(a),s=i>0?C(a.re/i,a.im/i):ke,f=Math.tanh(r*Math.atanh(Math.min(i,1-1e-12))),m=A(K(r*o),H(C(s.re*f,s.im*f)));return B(A(m,e))}function pn(e,t,r){if(r<=0)return e;const n=e.frameStart?{frameStart:e.frameStart}:{};return r>=1?e.frameStart?{...t,...n}:t:{...n,pose:mn(e.pose,t.pose,r),mark:C(e.mark.re+r*(t.mark.re-e.mark.re),e.mark.im+r*(t.mark.im-e.mark.im)),window:{center:{x:e.window.center.x+(t.window.center.x-e.window.center.x)*r,y:e.window.center.y+(t.window.center.y-e.window.center.y)*r},scale:e.window.scale*(t.window.scale/e.window.scale)**r}}}const yt={center:{x:0,y:0},scale:1},wn={minScale:.05,maxScale:200};function xt(e,t){return{x:t[0]/e.scale+e.center.x,y:t[1]/e.scale+e.center.y}}function pe(e,t,r,n,o){const a=Math.min(o.maxScale,Math.max(o.minScale,e.scale*n)),i=xt(e,t);return{...e,center:{x:i.x-r[0]/a,y:i.y-r[1]/a},scale:a}}function gn(e,t){if(!Number.isFinite(t)||t===0)return e;const r=Math.cos(t),n=Math.sin(t),o=(e.turn??0)+t;return{...e,center:{x:r*e.center.x-n*e.center.y,y:n*e.center.x+r*e.center.y},turn:Math.atan2(Math.sin(o),Math.cos(o))}}function yn(e,t){const r=e.turn??0;if(r===0)return[t[0],t[1]];const n=Math.cos(r),o=Math.sin(r);return[n*t[0]+o*t[1],n*t[1]-o*t[0]]}function xn(e,t,r={}){const n=r.limits??wn;switch(t.kind){case"reset":return r.home??yt;case"pan":return t.last?e:pe(e,t.from,t.to,1,n);case"frame":return t.last?e:pe(e,t.from,t.to,t.scale,n);case"zoom":return pe(e,t.anchor,t.anchor,t.scale,n)}}const vn=`
varying vec2 vUv;
void main() {
  const vec3 vertices[3] = vec3[](
    vec3(-1.0, -1.0, 0.0),
    vec3( 3.0, -1.0, 0.0),
    vec3(-1.0,  3.0, 0.0)
  );
  gl_Position = vec4(vertices[gl_VertexID], 1.0);
  vUv = gl_Position.xy * 0.5 + 0.5;
}
`,bn=`
varying vec2 vUv;
uniform vec2 center;
uniform float viewWidth;
uniform float viewHeight;
uniform float cellSize;
`,Sn=`
varying vec2 vUv;
uniform vec2 center;
uniform float viewWidth;
uniform float viewHeight;
uniform vec2 camA;
uniform vec2 camB;
uniform vec3 background;
`,vt=[Rr,Cr,Ar,Ir,Fr,...Y.flatMap(e=>[_r(e),Pr(e)])].join(`
`),Mn=`
// (cos, sin) of the view's turn.
uniform vec2 flatTurn;
void main() {
  vec2 st = vUv - 0.5;
  vec2 world = vec2(st.x * viewWidth + center.x, st.y * viewHeight + center.y);
  // The plane's turn about its origin (ViewWindow.turn): the view is R(turn) of the tiling.
  world = vec2(flatTurn.x * world.x + flatTurn.y * world.y,
    flatTurn.x * world.y - flatTurn.y * world.x);
  float parity;
  float cellColor;
  vec2 facePoint;
  vec2 domain = foldDomain(world, parity, cellColor, facePoint);
  // One pixel, in the chart's own units. Taken from \`world\`, which is linear in the
  // screen and therefore smooth — never from a folded quantity, whose V at every mirror
  // makes a quad-wide difference collapse. The chart is scale-free and takes unit-cell
  // coordinates, so the span is divided by the cell size to match.
  // The larger of the two axes, not just x. A wall's line width is set by the pixel size
  // along *its normal*, so a single scalar assumes square world-pixels; if the viewport's
  // world-per-pixel ever differs between axes — a resize mid-frame, a viewport whose
  // aspect does not match its pixel aspect — taking x alone would make horizontal lines
  // a different weight from vertical ones. Erring larger keeps a line from thinning below
  // a pixel, which is the failure that shows.
  float pixel = max(fwidth(world.x), fwidth(world.y)) / cellSize;
  // The chart is scale-free, so it takes unit-cell coordinates. The cell point goes along
  // for a region's texture, which reads the tile's frame from it.
  gl_FragColor = vec4(
    motif(chartCoord(domain / cellSize), parity, tileColor(facePoint, cellColor),
      faceUv(facePoint), pixel, facePoint), 1.0);
}
`,Tn=`
void main() {
  vec2 st = vUv - 0.5;
  vec2 view = vec2(st.x * viewWidth + center.x, st.y * viewHeight + center.y);
  if (!inProjection(view)) {
    // Outside the model there is no hyperbolic plane to draw — not a hole in
    // the tiling, the edge of the world.
    gl_FragColor = vec4(background, 1.0);
    return;
  }
  vec2 z = diskApply(camA, camB, toDisk(view));
  float parity;
  float cellColor;
  vec2 facePoint;
  vec2 domain = foldDomain(z, parity, cellColor, facePoint);
  // One pixel, in hyperbolic length. \`z\` is the disk point *before* folding, so it is
  // smooth in the screen where the folded point is not; and the fold is an isometry, so
  // a length measured here is the same length there. The 2/(1−|z|²) is the disk model's
  // conformal factor, which is what turns a disk-space step into a hyperbolic one.
  vec2 zx = vec2(dFdx(z.x), dFdx(z.y));
  vec2 zy = vec2(dFdy(z.x), dFdy(z.y));
  float pixel = 2.0 * max(length(zx), length(zy)) / max(1.0 - dot(z, z), 1.0e-6);
  // The unfolded point goes along for a region's texture, whose tile frame is its own
  // fold of it, by its own rule.
  gl_FragColor = vec4(
    motif(chartCoord(domain), parity, cellColor, faceUv(facePoint), pixel, z), 1.0);
}
`;function kn(e,t){return[bn,lt,ir(e),sr(e,t),vt,ct,Mn].join(`
`)}function En(e,t){if(!lr.includes(t))throw new Error(`unknown projection: ${t}`);return[Sn,lt,ur(t),cr,hr(e),dr(e),fr(e),vt,ct,Tn].join(`
`)}function bt(e){let t;return()=>(t??=e(),t)}const Rn=["zero","one","two","three","four","five","six"];function Ze(e){return e.length<=1?e[0]??"":`${e.slice(0,-1).join(", ")} and ${e[e.length-1]}`}function et(e,t){const r=[];for(const n of e){const o=r[r.length-1];o?.order===n?o.count+=1:r.push({order:n,count:1})}return r.length===e.length?`${Ze(e.map(n=>`${n}-`))}fold ${t}s`:Ze(r.map(({order:n,count:o})=>`${Rn[o]??o} ${n}-fold ${t}${o===1?"":"s"}`))}function St(e){const t=[...e.matchAll(/\d/g)].map(o=>o[0]);if(t.length===0)return e;const n=e.startsWith("*")?`mirrors crossing at ${et(t,"corner")}`:`${et(t,"rotation point")}, no mirrors`;return`${e}: ${n}`}function ae(e,t,r={}){const n=r.cellSize??.5,o=Kt[e],a=Vt(o,n,r.tileSides),i=o.lattice==="triangular"?6:4,s=r.tileSides??i,f=s===i;return{name:r.name??e,title:r.title??`${o.title} (${e})`,blurb:t,kind:"euclidean",shader:bt(()=>kn(o,r.tileSides)),cellSize:n,orbifold:St(o.orbifold),twoColorable:f?Qt(o.lattice):s===3,tileSides:s,symmetryOrder:a.orders[0],chartShape:a.shape,locate:(m,u={window:en},l=!1)=>{const h=Xt(o,xt(u.window,m),n);if(l){const p=Yt(o.lattice,n),x=f?h.cellPoint:jt(h.cellPoint,n);return{x:x.x/(2*p)+.5,y:x.y/(2*p)+.5}}return st(a.toChart(h.point))}}}const tt=new Map;function Cn(e,t){const r=`${e}-${t}`,n=tt.get(r);if(n)return n;const o=rr(e,t),a={tiling:o,chart:or(o),generators:nr(o)};return tt.set(r,a),a}function An(e,t,r,n="poincare"){const{tiling:o,chart:a,generators:i}=Cn(e,t);return{name:Pn(e,t,n),title:`{${e},${t}} on the ${In[n]}`,blurb:r,kind:"hyperbolic",shader:bt(()=>En(o,n)),cellSize:1,projection:n,schlafli:[e,t],orbifold:St(`*${[e,t,2].sort((s,f)=>f-s).join("")}`),twoColorable:tr(o),tileSides:e,symmetryOrder:e,chartShape:a.shape,reducePose:s=>er(s,i),carryFrameStart:(s,f,m)=>Zt(o,s,f,m),locate:(s,f,m=!1)=>{if(!f?.pose)return null;const u=nn({pose:f.pose,window:f.window},n,s,f.aspect??1);if(!u)return null;const l=Jt(o,u);if(m){const h=o.vertexDepth;return{x:l.facePoint.re/(2*h)+.5,y:l.facePoint.im/(2*h)+.5}}return st(a.toChart(l.point))}}}const In={poincare:"Poincaré disk",klein:"Klein disk",halfplane:"half-plane",hband:"horizontal band",vband:"vertical band",square:"square",rect:"fitted rectangle"},Fn=["poincare","halfplane","hband","vband","square","rect","klein"],_n={halfplane:"Drawn above a horizon: the bottom edge is infinitely far away.",hband:"Drawn in a level strip: both long edges are infinitely far away.",vband:"The same strip stood upright, which suits a tall screen.",square:"Drawn in a square: all four edges are infinitely far away.",rect:"Stretched to fill your window: resize it and the picture reflows.",klein:"Drawn so straight paths look straight; the price is distorted angles."};function Pn(e,t,r){return r==="poincare"?`${e}-${t}`:`${e}-${t}-${r}`}const On=[ae("p6m","Six triangles meet at every corner, and the paper stays flat.",{name:"3-6",title:"{3,6} Triangular tiling (p6m)",tileSides:3}),ae("p4m","Four squares meet at every corner, like graph paper.",{name:"4-4",title:"{4,4} Square tiling (p4m)",tileSides:4}),ae("p6m","Three hexagons meet at every corner. This is the honeycomb.",{name:"6-3",title:"{6,3} Hexagonal tiling (p6m)",tileSides:6}),ae("pmm","A rectangle of mirrors, the simplest kaleidoscope.")],Ln=[{p:3,q:7,blurb:"Seven triangles crowd around every corner, one more than flat paper can hold."},{p:3,q:8,blurb:"Eight triangles around every corner, even more crowded."},{p:4,q:5,blurb:"Five squares meet at every corner. Graph paper only fits four."},{p:4,q:6,blurb:"Six squares meet at every corner, two more than graph paper."},{p:5,q:4,blurb:"Pentagons with square corners, four at every meeting point."},{p:5,q:5,blurb:"Five pentagons meet at every corner."},{p:6,q:4,blurb:"Four hexagons meet at every corner, a honeycomb with extra room."},{p:6,q:5,blurb:"Five hexagons meet at every corner, the largest tiles in this list."},{p:7,q:3,blurb:"Seven-sided tiles, three at every corner. Flat paper cannot do this."},{p:8,q:3,blurb:"Eight-sided tiles, three at every corner. A classic of curved space."}],Dn=Ln.flatMap(({p:e,q:t,blurb:r})=>Fn.map(n=>An(e,t,n==="poincare"?r:`${r} ${_n[n]}`,n))),be=[...On,...Dn],Nn=(()=>{const e=be.filter(t=>/^\d+-\d+$/.test(t.name));return e[Math.floor(Math.random()*e.length)]})(),$n=[["-poincare",""],["-band","-hband"]];function Co(e){const t=be.find(r=>r.name===e);if(t)return t;for(const[r,n]of $n){if(!e?.endsWith(r))continue;const o=`${e.slice(0,-r.length)}${n}`,a=be.find(i=>i.name===o);if(a)return a}return Nn}const Ao={triangles:0,tiles:1,mirrored:1,spun:2};function Io(e){const t={key:"triangles",label:"Triangles"};if(!e.schlafli)return[{key:"tiles",label:"Tiles"},t];const[r,n]=e.schlafli,o=se(r,n,!1).length>0,a=se(r,n,!0).length>0,i=[];return o&&i.push({key:"tiles",label:"Tiles"}),a&&i.push({key:"mirrored",label:"Mirrored"}),!o&&!a&&i.push({key:"spun",label:"Tiles"}),[...i,t]}function Fo(e,t){if(!e.schlafli)return;const[r,n]=e.schlafli;return(t==="tiles"?se(r,n,!1)[0]:t==="mirrored"?se(r,n,!0)[0]:void 0)??ar(r)}function Un(e){return e.kind==="hyperbolic"?Math.PI/e.tileSides:e.tileSides===3?Math.PI/6:0}const Mt=e=>e.tileSides===4&&e.symmetryOrder===2;function Tt(){const e=Math.hypot(1,ze);return[1/e,ze/e]}function Wn(e){if(Mt(e)){const[n,o]=Tt();return[[n,o],[-n,o],[-n,-o],[n,-o]]}const t=e.tileSides,r=Un(e)+Math.PI/t;return Array.from({length:t},(n,o)=>{const a=r+2*Math.PI*o/t;return[Math.cos(a),Math.sin(a)]})}function kt(e){if(Mt(e)){const[r,n]=Tt();return{center:[0,0],edge:[r,0],vertex:[r,n]}}const t=Math.PI/e.tileSides;return{center:[0,0],edge:[Math.cos(t),0],vertex:[Math.cos(t),Math.sin(t)]}}const rt=(e,t,r)=>[e[0]+r*(t[0]-e[0]),e[1]+r*(t[1]-e[1])];function Gn(e,t){const{center:r,edge:n,vertex:o}=kt(e),a=t.at==="vertex"?o:r,i=t.at==="vertex"?r:o,s=rt(a,n,t.toEdge),f=rt(a,i,t.toCorner),m=M=>{const I=Math.hypot(M[0]-a[0],M[1]-a[1])||1;return[(M[0]-a[0])/I,(M[1]-a[1])/I]},[u,l]=m(n),[h,p]=m(i),x=u+h,y=l+p,d=f[0]-s[0],w=f[1]-s[1],v=((s[0]-a[0])*w-(s[1]-a[1])*d)/(x*w-y*d)*(t.bend??1);return[s,[a[0]+v*x,a[1]+v*y],f]}function _o(e,t,r,n,o=!1){const{center:a,edge:i,vertex:s}=kt(e);if(t==="tiles")return o?[a,[s[0],-s[1]],s]:Wn(e);if(t==="triangles"||!r)return[a,i,s];const[f,m,u]=Gn(e,r),l=r.at==="vertex";return n?l?[a,i,f,m,u]:[f,i,s,u,m]:l?[s,u,m,f]:[a,f,m,u]}function Po(e){const t=e.map(o=>o[0]),r=e.map(o=>o[1]),n=Math.max(Math.max(...t)-Math.min(...t),Math.max(...r)-Math.min(...r))/2;return{cx:(Math.max(...t)+Math.min(...t))/2,cy:(Math.max(...r)+Math.min(...r))/2,hx:n,hy:n}}const Oo=[{key:"ink",label:"Ink",color:[.06,.07,.11],css:"#101322"},{key:"chalk",label:"Chalk",color:[.96,.96,.94],css:"#f5f5f0"},{key:"madder",label:"Madder",color:[.62,.11,.13],css:"#9e1c21"},{key:"indigo",label:"Indigo",color:[.13,.24,.55],css:"#223d8c"},{key:"verdigris",label:"Verdigris",color:[.09,.45,.42],css:"#17736b"},{key:"ochre",label:"Ochre",color:[.78,.56,.16],css:"#c78f29"}],Lo=[{key:"fine",label:"Fine",width:.008},{key:"medium",label:"Medium",width:.02},{key:"broad",label:"Broad",width:.05}],zn={width:.02,color:[.1,.11,.15],opacity:1},we=512;function Do(e){const[t,r]=c.useState([]),n=c.useMemo(()=>Be(we),[]),o=c.useRef(null),a=c.useRef([]),i=c.useMemo(()=>{const d=new Ke(n.data,we,we,Xe,Ye);return d.minFilter=ne,d.magFilter=ne,d.needsUpdate=!0,d},[n]),s=c.useCallback(d=>{n.data.fill(0);for(const w of d)re(n,w,e);i.needsUpdate=!0},[n,e,i]),f=c.useCallback((d,w)=>{o.current={points:[d],brush:w},re(n,{...w,points:[d]},e),i.needsUpdate=!0},[n,e,i]),m=c.useCallback(d=>{const w=o.current;if(!w)return;const T=w.points[w.points.length-1];w.points.push(d),re(n,{...w.brush,points:[T,d]},e),i.needsUpdate=!0},[n,e,i]),u=c.useCallback(()=>{const d=o.current;if(o.current=null,!d)return;const w={...d.brush,points:d.points},T=[...a.current,w];a.current=T,r(T),s(T)},[s]),l=c.useCallback(()=>{o.current=null;const d=a.current.slice(0,-1);a.current=d,r(d),s(d)},[s]),h=c.useCallback(()=>{o.current=null,a.current=[],r([]),s([])},[s]),p=c.useCallback(d=>{o.current=null,a.current=d,r(d),s(d)},[s]),x=c.useCallback(()=>s(a.current),[s]),y=c.useCallback(d=>{const w=Be(d);for(const v of a.current)re(w,v,e);const T=new Ke(w.data,d,d,Xe,Ye);return T.minFilter=ne,T.magFilter=ne,T.needsUpdate=!0,T},[e]);return c.useEffect(()=>{s(a.current)},[s]),c.useMemo(()=>({strokes:t,texture:i,beginStroke:f,extendStroke:m,endStroke:u,undo:l,clear:h,load:p,rebuild:x,exportTexture:y}),[t,i,f,m,u,l,h,p,x,y])}const Bn={minScale:gt,maxScale:ft},Hn=7;function qn(e){if(e.trim()==="")return;const t=Number(e);return Number.isFinite(t)?t:void 0}function Vn(e=Bn){return{parse:t=>{if(t==null)return;const r=t.split(",");if(r.length!==7&&r.length!==8)return;const n=r.map(qn);if(n.some(p=>p===void 0))return;const[o,a,i,s,f,m,u,l]=n,h=l===void 0?0:Math.round(l);if(!(h<0||h>=32)&&!(o*o+a*a-(i*i+s*s)<=0)&&u>0)return{pose:B({a:C(o,a),b:C(i,s)}),window:{center:{x:f,y:m},scale:Math.min(e.maxScale,Math.max(e.minScale,u))},mark:dt,...h?{frameStart:{turns:h%16,flip:h>=16}}:{}}},format:t=>{const r=t.frameStart,n=r?r.turns%16+(r.flip?16:0):0;return[t.pose.a.re,t.pose.a.im,t.pose.b.re,t.pose.b.im,t.window.center.x,t.window.center.y,t.window.scale].map(o=>mr(o,Hn)).join(",")+(n?`,${n}`:"")}}}const No=Vn();function $o(e,t,r=1e-9){return Math.abs(e.pose.a.re-t.pose.a.re)<r&&Math.abs(e.pose.a.im-t.pose.a.im)<r&&Math.abs(e.pose.b.re-t.pose.b.re)<r&&Math.abs(e.pose.b.im-t.pose.b.im)<r&&Math.abs(e.window.center.x-t.window.center.x)<r&&Math.abs(e.window.center.y-t.window.center.y)<r&&Math.abs(e.window.scale-t.window.scale)<r}const Kn=420;function Xn(e){return e<.5?4*e*e*e:1-(-2*e+2)**3/2}function Yn({projection:e,limits:t,initial:r,getAspect:n,aspect:o=1,margin:a,reduce:i,carryFrame:s}){const f=pr(),m=c.useMemo(()=>t??Ee(e,o,a).limits,[t,e,o,a]),u=c.useMemo(()=>mt(e,o,a),[e,o,a]),l=c.useMemo(()=>r?Qe(r,e,o,a):u,[r,e,o,a,u]),[h,p]=c.useState(l),[x,y]=c.useState(!0),[d,w]=c.useState({projection:e,aspect:o,margin:a});(d.projection!==e||d.aspect!==o||d.margin!==a)&&(w({projection:e,aspect:o,margin:a}),p(F=>x?l:Qe(F,e,o,a)));const T=c.useRef(h);c.useEffect(()=>{T.current=h});const v=c.useRef(null),M=c.useCallback(()=>{v.current!==null&&(cancelAnimationFrame(v.current),v.current=null)},[]);c.useEffect(()=>M,[M]);const I=c.useRef(l);c.useEffect(()=>{I.current=l});const P=c.useCallback(()=>{if(M(),y(!0),f){p(l);return}const F=T.current,_=performance.now(),$=k=>{const V=Math.min(1,(k-_)/Kn);p(pn(F,I.current,Xn(V))),v.current=V<1?requestAnimationFrame($):null};v.current=requestAnimationFrame($)},[M,f,l]),q=c.useCallback(F=>{if(M(),F.kind==="reset"){P();return}y(!1),p(_=>on(_,F,e,{limits:m,home:l,aspect:n?.(),margin:a,reduce:i,carryFrame:s}))},[M,P,e,m,l,n,a,i,s]),j=c.useCallback(F=>{M(),y(!1),p(_=>un(_,F,e,n?.()??1,i,s))},[M,e,n,i,s]),D=c.useCallback(F=>{M(),y(!1),p(_=>Zr(_,F,i,s))},[M,i,s]);return c.useMemo(()=>({camera:h,home:l,baseline:u,onViewGesture:q,rotate:j,turn:D,reset:P}),[h,l,u,q,j,D,P])}function jn(e,t){return e.startedAt===null?0:t-e.startedAt}function Qn(e,t){e.pendingInputAt===null&&(e.pendingInputAt=t)}function Jn(e,t){if(e.startedAt===null&&(e.startedAt=t),e.lastFrameAt!==null){const r=t-e.lastFrameAt;r>=0&&qe(e.frames,r)}if(e.lastFrameAt=t,e.pendingInputAt!==null){const r=t-e.pendingInputAt;r>=0&&qe(e.inputs,r),e.pendingInputAt=null}}function Zn(e){He(e.frames),He(e.inputs),e.pendingInputAt=null,e.lastFrameAt=null,e.startedAt=null}const eo=250;function nt(e){const t=gr(e.frames);return{fps:t.fps,medianMs:t.medianMs,p95Ms:t.p95Ms,inputP95Ms:yr(e.inputs,.95),frames:t.count,elapsedMs:jn(e,performance.now()),mapping:to()}}function to(){if(typeof document>"u")return;const e=document.querySelector("canvas");if(!e)return;const t=e.getBoundingClientRect(),r=window.devicePixelRatio||1,n=t.width>0?e.width/(t.width*r):1;return{dpr:r,cssWidth:t.width,cssHeight:t.height,bufferWidth:e.width,bufferHeight:e.height,scale:n}}function ge(e){return e!==void 0&&Number.isFinite(e)?`${e.toFixed(1)}ms`:"—"}const ro=({diagnostics:e})=>{const[t,r]=c.useState(null);c.useEffect(()=>{const f=setInterval(()=>r(nt(e)),eo);return()=>clearInterval(f)},[e]);const n=c.useCallback(()=>{Zn(e),r(nt(e))},[e]),o=(t?.elapsedMs??0)/1e3,a=Math.floor(o/60),i=Math.floor(o%60),s=t?.fps;return E.jsxs("div",{className:Ve(wr,"pointer-events-auto font-mono text-[11px] leading-tight"),role:"status","aria-label":"Rendering diagnostics",children:[E.jsxs("div",{children:[s!==void 0&&Number.isFinite(s)?s.toFixed(0):"—"," fps median"]}),E.jsxs("div",{children:["frame p50 ",ge(t?.medianMs)," · p95 ",ge(t?.p95Ms)]}),E.jsxs("div",{children:["input→frame p95 ",ge(t?.inputP95Ms)]}),E.jsxs("div",{children:[a,"m ",String(i).padStart(2,"0"),"s · ",t?.frames??0," frames"]}),t?.mapping&&E.jsxs(E.Fragment,{children:[E.jsxs("div",{className:"mt-1",children:["dpr ",t.mapping.dpr," · css"," ",t.mapping.cssWidth.toFixed(1),"×",t.mapping.cssHeight.toFixed(1)]}),E.jsxs("div",{children:["buffer ",t.mapping.bufferWidth,"×",t.mapping.bufferHeight]}),E.jsxs("div",{className:Ve(Math.abs(t.mapping.scale-1)>.001&&"font-bold"),children:["buffer/device ",t.mapping.scale.toFixed(4),Math.abs(t.mapping.scale-1)>.001?" ← resampled":" ✓"]})]}),E.jsx("button",{type:"button",className:"mt-1 w-full rounded border border-current/30 px-1 text-[10px] opacity-70 hover:opacity-100",onClick:n,children:"reset"})]})},no=({diagnostics:e})=>(Mr(()=>Jn(e,performance.now())),null),ie=1,oo=2;function ot(){return typeof window>"u"?ie:Math.min(oo,Math.max(ie,window.devicePixelRatio||ie))}function ao(){const[e,t]=c.useState(ot);return c.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;let r=null,n=!1;const o=()=>{if(n)return;const i=window.devicePixelRatio||ie;r=window.matchMedia(`(resolution: ${i}dppx)`),r.addEventListener("change",a,{once:!0})},a=()=>{t(ot()),o()};return o(),()=>{n=!0,r?.removeEventListener("change",a)}},[]),e}const io={out:0,side:1,corner:2},so={tiles:0,triangles:1,cut:2};function Et(e){if(typeof e=="number")return e;if(e.length===2)return new xe(e[0],e[1]);if(e.length===3)return new ve(e[0],e[1],e[2]);throw new Error(`unsupported uniform arity: ${e.length}`)}function ye(e,t){for(const[r,n]of Object.entries(t)){const o=e.uniforms[r];if(!o)continue;const a=Et(n);(a instanceof xe||a instanceof ve)&&(o.value instanceof xe||o.value instanceof ve)?o.value.fromArray(n):o.value=a}}const lo=({fragmentShader:e,uniforms:t,textures:r,exportTuning:n,coloring:o})=>{const a=Tr(u=>u.invalidate),i=c.useMemo(()=>{const u={};for(const[l,h]of Object.entries(t))u[l]={value:Et(h)};for(const l of Object.keys(r??{}))u[l]={value:null};for(const l of Y)Object.assign(u,Or(l),Lr(l),{[`${l}Along`]:{value:0},[`${l}TextureFrame`]:{value:0},[`${l}FrameRuleA`]:{value:new oe(0,1,2,3)},[`${l}FrameRuleB`]:{value:new oe(4,5,6,7)},[`${l}FrameRuleMirrored`]:{value:1},[`${l}RimWidths`]:{value:new oe(1,0,0,0)}});return Object.assign(u,Dr()),u.shapeKind={value:0},u.regionSplit={value:0},u.cutShape={value:new oe(0,.5,.5,0)},new kr({uniforms:u,vertexShader:vn,fragmentShader:e,defines:Nr([])})},[e]);c.useEffect(()=>()=>{i.dispose()},[i]),c.useEffect(()=>{ye(i,t),a()},[i,t,a]),c.useEffect(()=>{for(const[u,l]of Object.entries(r??{})){const h=i.uniforms[u];h&&(h.value=l)}a()},[i,r,a]),c.useEffect(()=>{const u=i.uniforms;$r(i,Y.map((x,y)=>o?.regions[y]?.texture?.draw)),Y.forEach((x,y)=>{const d=o?.regions[y],w=d?.texture;u[`${x}Along`].value=io[d?.fill.along??"out"],Ur(u,x,w?.draw),Wr(u,x,d?.overlay),u[`${x}TextureFrame`].value=w?.frame??0;const T=w?.rule?.to??[],v=I=>T[I]??I;u[`${x}FrameRuleA`].value.set(v(0),v(1),v(2),v(3)),u[`${x}FrameRuleB`].value.set(v(4),v(5),v(6),v(7)),u[`${x}FrameRuleMirrored`].value=w?.rule&&!w.rule.mirrored?0:1;const M=d?.rimWidths;u[`${x}RimWidths`].value.set(M?.tile??1,M?.toEdge??0,M?.toVertex??0,M?.cut??0)});const[l,h]=o?.regions??[];l&&Gr(u,{palette:l.fill.palette,value:{scale:l.fill.scale,offset:l.fill.offset,wrap:"none"},...l.fill.tone?{tone:l.fill.tone}:{},interior:h?{kind:"palette",palette:h.fill.palette,scale:h.fill.scale,offset:h.fill.offset,...h.fill.tone?{tone:h.fill.tone}:{}}:{kind:"solid",color:[0,0,0]}}),u.shapeKind.value=so[o?.shape??"tiles"],u.regionSplit.value=o?.regions[1]?1:0;const p=o?.cut;u.cutShape.value.set(p?.at==="vertex"?1:0,p?.toEdge??.5,p?.toCorner??.5,p?.bend??0),a()},[i,o,a]);const s=c.useRef({uniforms:t,textures:r,exportTuning:n});c.useEffect(()=>{s.current={uniforms:t,textures:r,exportTuning:n}});const f=c.useMemo(()=>{let u={};return{get apron(){return s.current.exportTuning?.apron},frame:()=>{const l=s.current.uniforms,h=l.center;return{center:[h[0],h[1]],width:l.viewWidth,height:l.viewHeight}},prepare:()=>{u=s.current.exportTuning?.textures?.()??{};for(const[l,h]of Object.entries(u))i.uniforms[l]&&(i.uniforms[l].value=h)},applyWindow:l=>{ye(i,{center:l.center,viewWidth:l.width,viewHeight:l.height,...s.current.exportTuning?.uniformsFor(l.cssScale)})},restore:()=>{const l=s.current;ye(i,l.uniforms);for(const[h,p]of Object.entries(l.textures??{}))i.uniforms[h]&&(i.uniforms[h].value=p);for(const h of Object.values(u))h.dispose();u={}}}},[i]);vr(f);const m=c.useMemo(()=>{const u=new Er;return u.setDrawRange(0,3),u},[]);return c.useEffect(()=>()=>{m.dispose()},[m]),E.jsx("mesh",{material:i,geometry:m})},co=2,uo=2048,ho=2;function fo(e,t){if(!e||t.pixelWidth<=0||t.pixelHeight<=0)return 0;const r=t.pixelWidth/2,n=t.pixelHeight/2;return Math.max((e.left??0)/r,(e.right??0)/r,(e.top??0)/n,(e.bottom??0)/n)}function mo(e){const t=it(e),r=t.aspect>=1?[t.aspect,1]:[1,1/t.aspect];return{SQ_QUARTER_K:t.quarterK,SQ_QUARTER_KP:t.quarterKp,SQ_MODULUS:t.k,SQ_MODULUS_COMPLEMENT:Math.sqrt(Math.max(0,1-t.k*t.k)),SQ_CENTER_SCALE:t.centerScale,SQ_HALF_EXTENT:r}}function po(e,t){return{tintPrimary:e.tintPrimary,tintSecondary:e.tintSecondary,tintTertiary:e.tintTertiary,inkColor:e.inkColor,inkWidth:e.inkWidth*t}}function wo(e){return{guideStrength:e==="create"?1:0}}function go(e){return{motifOnTile:e?1:0}}const Uo=({scene:e,mode:t="explore",brush:r=zn,palette:n,onTile:o=!1,theme:a="light",className:i,safeInset:s,initialCamera:f,onCameraChange:m,onWindowChange:u,initialWindow:l,motif:h,diagnostics:p,exporterRef:x,coloring:y,rotation:d,caption:w})=>{const T=c.useRef(1),[v,M]=c.useState(1),[I,P]=c.useState(0),q=c.useCallback(g=>{T.current=g.aspect,M(S=>Math.abs(S-g.aspect)<1e-6?S:g.aspect);const b=fo(s,g);P(S=>Math.abs(S-b)<1e-6?S:b)},[s]),j=c.useCallback(()=>T.current,[]),D=n??Yr(a),F=c.useMemo(()=>{const g=[...D.tintPrimary];return{shape:"tiles",regions:[{fill:{palette:new Sr({pacing:[1,1,1],color0:g,color1:g}),along:"out",scale:1,offset:0}}]}},[D]),_=ao(),$=e.projection??"poincare",k=e.kind==="hyperbolic",V=y?.regions[0]?.texture?.rule??y?.regions[1]?.texture?.rule,Fe=c.useRef(V);c.useEffect(()=>{Fe.current=V});const Rt=c.useCallback((g,b)=>{const S=Fe.current;if(!S||!e.carryFrameStart)return g;const z=L(b);return e.carryFrameStart(S,g,zt=>N(z,zt))},[e]),R=Yn({projection:$,initial:f,getAspect:j,aspect:v,margin:I,reduce:e.reducePose,carryFrame:Rt}),[U,_e]=c.useState(l??yt),he=U.turn??0,Ct=c.useMemo(()=>[Math.cos(he),Math.sin(he)],[he]),de=R.camera.frameStart,Pe=!!de?.flip&&!!V?.mirrored,At=c.useMemo(()=>[(de?.turns??0)*2*Math.PI/(e.tileSides||1),Pe?1:0],[de,Pe,e.tileSides]),It=k?R.camera:{window:U},[Q,Ft]=c.useState(!1),[Oe,_t]=c.useState(null),Pt=c.useCallback(({log:g})=>_t(g||"no driver log"),[]);if(Oe!==null)throw new Error(`This scene's shader could not be compiled — ${Oe}`);const Ot=c.useCallback(g=>{if(p&&Qn(p,performance.now()),Q||Ft(!0),t==="create"&&g.kind==="pan"){const b=e.locate(k?g.to:yn(U,g.to),k?{...R.camera,aspect:T.current}:{window:U},o);g.last?h.endStroke():b&&(g.first?h.beginStroke(b,r):h.extendStroke(b));return}k?R.onViewGesture(g):_e(b=>xn(b,g))},[p,Q,t,e,k,R,U,h,r,o]);c.useEffect(()=>{k&&m?.(R.camera,R.baseline)},[k,R.camera,R.baseline,m]),c.useEffect(()=>{k||u?.(U)},[k,U,u]);const J=e.symmetryOrder?2*Math.PI/e.symmetryOrder:0,Le=R.rotate,fe=d!==void 0,Z=k&&t!=="create"&&!fe?ln(R.camera,$,{aspect:v}):null,ee=k?Jr(R.camera):U.turn??0,De=ee===null?null:Math.round(ee*1800/Math.PI)/10,Ne=R.turn,X=c.useCallback(g=>{k?Ne(g):_e(b=>gn(b,g))},[k,Ne]),$e=c.useRef(ee);c.useEffect(()=>{$e.current=ee});const Ue=c.useCallback(g=>{const b=$e.current;if(b===null)return;const S=g*Math.PI/180-b;X(Math.atan2(Math.sin(S),Math.cos(S)))},[X]),We=d?.onChange;c.useEffect(()=>{We?.(De,Ue)},[We,De,Ue]);const Lt=c.useMemo(()=>Z?[[Z[0],Z[1]]]:[],[Z]),Dt=c.useMemo(()=>({controlPoints:[{key:"rotate",label:"Rotate the tiling"}]}),[]),Nt=c.useCallback(g=>{const b=g[0];b&&Le(cn(R.camera,$,b,{aspect:T.current,step:J}))},[Le,R.camera,$,J]);c.useEffect(()=>{const g=J||Math.PI/12,b=S=>{if(S.metaKey||S.ctrlKey||S.altKey)return;const z=S.target;if(!(z?.isContentEditable||z&&/^(INPUT|TEXTAREA|SELECT)$/.test(z.tagName))){if(S.key==="[")X(-g);else if(S.key==="]")X(g);else return;S.preventDefault()}};return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[J,X]);const $t=c.useMemo(()=>({baseViewSize:co}),[]),Ut=c.useMemo(()=>({uniformsFor:g=>({inkWidth:D.inkWidth*g,guideStrength:0,rimScale:g/_}),textures:()=>(h.endStroke(),{motifTexture:h.exportTexture(uo)}),apron:ho}),[D.inkWidth,h,_]),Wt=c.useCallback((g,b)=>{const S=[];if(w&&S.push({align:"SW",content:w}),t==="create"){const z=Math.max(s?.left??0,s?.right??0)+xr;S.push({align:"NC",content:"Drawing: pinch or shift‑drag to move the view",maxWidth:Math.max(120,b.pixelWidth-2*z)})}else Q||S.push({align:"MC",content:k?`Drag to travel
Pinch or scroll to reframe${fe?"":`
Drag the dot to turn`}`:`Drag to pan
Pinch or scroll to zoom`});return p&&S.push({align:"SE",content:E.jsx(ro,{diagnostics:p})}),S},[w,t,Q,k,fe,p,s]),Gt=c.useMemo(()=>({mode:"auto"}),[]);return E.jsx(br,{className:i,viewParams:$t,safeInset:s,frameloop:"demand",panZoom:!1,onViewChange:q,onViewGesture:Ot,onInfoOverlay:Wt,infoOverlayConfig:Gt,controlPoints:Lt,onControlPointsChange:Nt,controlPointParams:Dt,onContextRestored:h.rebuild,onShaderError:Pt,exporterRef:x,children:g=>{const b={...dn(It.window,g),...po(D,_),rimScale:1,flatTurn:Ct,frameStart:At,...wo(t),...go(o),...k?{...hn(R.camera),background:D.background,...$==="rect"?mo(g.aspect):{}}:{cellSize:e.cellSize}};return E.jsxs(E.Fragment,{children:[E.jsx(lo,{fragmentShader:e.shader(),uniforms:b,textures:{motifTexture:h.texture},exportTuning:Ut,coloring:y??F}),p&&E.jsx(no,{diagnostics:p})]})}},e.name)};export{Lo as B,On as E,Ln as H,yt as I,Oo as P,Ao as T,_o as a,Fo as b,Uo as c,No as d,Fn as e,Co as f,be as g,In as h,$o as i,Po as o,Yr as p,Io as s,Do as u};
