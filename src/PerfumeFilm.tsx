import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';

const GOLD = '#c9a76b';
const products = [
  {name: 'Lattafa Tharwah', image: 'perfumes/01-lattafa-tharwah.jpg'},
  {name: 'Ishq Al Shuyukh Silver', image: 'perfumes/02-ishq-al-shuyukh-silver.jpg'},
  {name: 'Lattafa Nebras', image: 'perfumes/03-lattafa-nebras.jpg'},
  {name: 'Khalid Niche Emarati', image: 'perfumes/04-khalid-niche-emarati.jpg'},
  {name: 'Veneno Scarlet', image: 'perfumes/05-veneno-scarlet.jpg'},
  {name: 'Hayaam Niche Emarati', image: 'perfumes/06-hayaam-niche-emarati.jpg'},
  {name: 'Riiffs Noor', image: 'perfumes/07-riiffs-noor.jpg'},
  {name: 'Riiffs Momento', image: 'perfumes/08-riiffs-momento.jpg'},
  {name: 'Armaf Precieux I', image: 'perfumes/09-armaf-precieux-i.jpg'},
  {name: 'Lattafa Art of Universe', image: 'perfumes/10-lattafa-art-of-universe.jpg'},
];

const FilmGrain: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none', opacity: 0.13, mixBlendMode: 'soft-light', backgroundImage: 'radial-gradient(ellipse at 50% 40%, transparent 20%, rgba(0,0,0,.68) 100%), repeating-linear-gradient(0deg, rgba(255,255,255,.025) 0px, transparent 1px, transparent 3px)'}} />
);

const MarbleStage: React.FC<{children?: React.ReactNode; glow?: number}> = ({children, glow = 0.3}) => (
  <AbsoluteFill style={{overflow: 'hidden', background: `radial-gradient(ellipse at 50% 48%, rgba(120,98,68,${glow}) 0%, rgba(35,32,29,.28) 25%, transparent 60%), linear-gradient(160deg,#08090a 0%,#171719 48%,#050506 100%)`}}>
    <AbsoluteFill style={{top: '68%', height: '32%', transform: 'perspective(700px) rotateX(58deg) scale(1.45)', transformOrigin: 'top center', background: 'repeating-linear-gradient(156deg, transparent 0 42px, rgba(190,177,154,.075) 43px, transparent 45px, transparent 118px), linear-gradient(180deg,rgba(0,0,0,.16),#020203)', borderTop: '1px solid rgba(214,191,146,.24)', boxShadow: '0 -18px 48px rgba(0,0,0,.7)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(105deg, transparent 20%, rgba(255,255,255,.035) 49%, transparent 63%)'}} />
    {children}
    <FilmGrain />
  </AbsoluteFill>
);

const Eyebrow: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: 'Arial, sans-serif', color: GOLD, fontSize: 18, letterSpacing: 8, textTransform: 'uppercase'}}>{children}</div>
);

const ProductImage: React.FC<{image: string; label: string; scale?: number; compact?: boolean}> = ({image, label, scale = 1, compact = false}) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 150], [14, -10], {extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)});
  return (
    <div style={{position: 'relative', width: compact ? '100%' : '82%', height: compact ? '100%' : '68%', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${drift}px) scale(${scale})`}}>
      <div style={{position: 'absolute', width: '65%', height: '9%', bottom: '6%', borderRadius: '50%', background: 'rgba(0,0,0,.85)', filter: 'blur(24px)'}} />
      <Img src={staticFile(image)} alt={label} style={{position: 'relative', width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 26px 30px rgba(0,0,0,.72))'}} />
      {!compact && <div style={{position: 'absolute', bottom: '-4%', left: '12%', right: '12%', height: '15%', background: 'linear-gradient(180deg,rgba(232,215,181,.10),transparent)', filter: 'blur(10px)', transform: 'scaleY(-1)', opacity: .42, maskImage: 'linear-gradient(180deg,black,transparent)'}} />}
    </div>
  );
};

const Hero: React.FC<{product: (typeof products)[number]; index: number}> = ({product, index}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 18, 82, 105], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const reveal = interpolate(frame, [0, 34], [0.94, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const beamX = interpolate(frame, [0, 90], [-35, 38], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{opacity}}>
      <MarbleStage glow={0.19}>
        <div style={{position: 'absolute', top: 0, left: `${beamX}%`, width: 3, height: '72%', background: `linear-gradient(180deg,transparent,rgba(231,202,145,.65),transparent)`, filter: 'blur(8px)', boxShadow: '0 0 60px 18px rgba(214,178,111,.15)', transform: 'rotate(15deg)'}} />
        <div style={{position: 'absolute', top: '13%', width: '100%', textAlign: 'center'}}><Eyebrow>Fragrance No. {String(index + 1).padStart(2, '0')}</Eyebrow></div>
        <div style={{position: 'absolute', inset: '18% 0 16%', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${reveal})`}}>
          <ProductImage image={product.image} label={product.name} />
        </div>
        <div style={{position: 'absolute', bottom: '12%', width: '100%', textAlign: 'center'}}>
          <div style={{color: '#f0e9dd', fontFamily: 'Georgia,serif', fontSize: 34, letterSpacing: 2}}>{product.name}</div>
          <div style={{margin: '18px auto 0', width: 54, height: 1, background: GOLD, opacity: .8}} />
        </div>
      </MarbleStage>
    </AbsoluteFill>
  );
};

const PairPortrait: React.FC<{product: (typeof products)[number]; side: 'left' | 'right'}> = ({product, side}) => (
  <div style={{width: '49%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{height: '80%', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><ProductImage image={product.image} label={product.name} scale={0.82} /></div>
    <div style={{fontFamily: 'Georgia,serif', color: '#eee8dc', fontSize: 22, textAlign: 'center', letterSpacing: 1, maxWidth: '90%'}}>{product.name}</div>
  </div>
);

const Duo: React.FC<{pair: number}> = ({pair}) => {
  const a = products[pair * 2];
  const b = products[pair * 2 + 1];
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12, 108, 120], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity}}><MarbleStage glow={0.28}>
    <div style={{position: 'absolute', top: '13%', width: '100%', textAlign: 'center'}}><Eyebrow>The collection · {String(pair + 1).padStart(2, '0')}</Eyebrow></div>
    <div style={{position: 'absolute', top: '20%', bottom: '18%', left: '5%', right: '5%', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <PairPortrait product={a} side="left" /><div style={{height: '45%', width: 1, background: 'linear-gradient(transparent,rgba(201,167,107,.6),transparent)'}} /><PairPortrait product={b} side="right" />
    </div>
  </MarbleStage></AbsoluteFill>;
};

const PairSequence: React.FC<{pair: number}> = ({pair}) => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={105}><Hero product={products[pair * 2]} index={pair * 2} /></Sequence>
    <Sequence from={105} durationInFrames={105}><Hero product={products[pair * 2 + 1]} index={pair * 2 + 1} /></Sequence>
    <Sequence from={210} durationInFrames={90}><Duo pair={pair} /></Sequence>
  </AbsoluteFill>
);

const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20, 150, 178], [0, 1, 1, 0], {extrapolateRight: 'clamp'});
  const beam = interpolate(frame, [0, 150], [-20, 45], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity}}><MarbleStage glow={interpolate(frame, [0, 120], [0.02, 0.24], {extrapolateRight: 'clamp'})}>
    <div style={{position: 'absolute', top: 0, left: `${beam}%`, height: '68%', width: 2, background: 'linear-gradient(transparent,rgba(225,193,131,.72),transparent)', boxShadow: '0 0 72px 26px rgba(214,178,111,.16)', transform: 'rotate(16deg)'}} />
    <div style={{position: 'absolute', top: '35%', width: '100%', textAlign: 'center', transform: `translateY(${interpolate(frame, [0, 120], [22, 0], {extrapolateRight: 'clamp'})}px)`}}>
      <Eyebrow>A study in scent</Eyebrow>
      <div style={{fontFamily: 'Georgia,serif', color: '#f3eee5', fontSize: 68, letterSpacing: 8, marginTop: 32, textShadow: '0 5px 35px rgba(0,0,0,.8)'}}>THE ART OF<br/>FRAGRANCE</div>
      <div style={{height: 1, width: 86, background: GOLD, margin: '34px auto'}} />
      <div style={{color: '#b7aa94', fontFamily: 'Arial,sans-serif', letterSpacing: 5, fontSize: 13}}>AN OLFACTIVE COLLECTION</div>
    </div>
  </MarbleStage></AbsoluteFill>;
};

const Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const titleOpacity = interpolate(frame, [55, 75, 115], [0, 1, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const fade = interpolate(frame, [112, 120], [1, 0], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity: fade}}><MarbleStage glow={0.34}>
    <div style={{position: 'absolute', top: '7%', width: '100%', textAlign: 'center'}}><Eyebrow>The complete collection</Eyebrow></div>
    <div style={{position: 'absolute', top: '17%', left: '5%', right: '5%', height: '56%', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gridTemplateRows: 'repeat(2, 1fr)', gap: '8px 0'}}>
      {products.map((product) => <div key={product.image} style={{minWidth: 0, minHeight: 0, display: 'flex', justifyContent: 'center', alignItems: 'center'}}><ProductImage image={product.image} label={product.name} compact /></div>)}
    </div>
    <div style={{position: 'absolute', bottom: '11%', width: '100%', textAlign: 'center', opacity: titleOpacity}}>
      <div style={{fontFamily: 'Georgia,serif', color: '#f3eee5', fontSize: 49, letterSpacing: 5}}>THE ART OF FRAGRANCE</div>
      <div style={{height: 1, width: 80, background: GOLD, margin: '24px auto'}} />
      <div style={{fontFamily: 'Arial,sans-serif', color: GOLD, fontSize: 14, letterSpacing: 5}}>A COLLECTION OF DISTINCTION</div>
    </div>
  </MarbleStage></AbsoluteFill>;
};

export const DarkLuxuryPerfumeFilm: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#050506', fontFamily: 'Georgia,serif'}}>
    <Sequence from={0} durationInFrames={180}><Opening /></Sequence>
    {Array.from({length: 5}, (_, pair) => <Sequence key={pair} from={180 + pair * 300} durationInFrames={300}><PairSequence pair={pair} /></Sequence>)}
    <Sequence from={1680} durationInFrames={120}><Finale /></Sequence>
  </AbsoluteFill>
);
