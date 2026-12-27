import React from 'react';
import {
  RELIEF_WORDMARK_STYLES,
  ReliefSurfacePipeline,
  VATICAN_ENTABLATURE_CROSS_PIPELINES,
} from '../data/wordmarkReliefDefs';

const ReliefFilterNode: React.FC<{ pipeline: ReliefSurfacePipeline }> = ({ pipeline }) => {
  const mergeInputs: string[] = [];
  const castShadows = pipeline.castShadows || [];
  const rimEdges = pipeline.rimEdges || [];
  const extrudeSteps = pipeline.extrudeSteps || [];
  const innerShadows = pipeline.innerShadows || [];
  const specular = pipeline.specular;

  castShadows.forEach((_, idx) => mergeInputs.push(`cs${idx}`));
  rimEdges.forEach((_, idx) => mergeInputs.push(`rm${idx}`));
  for (let i = extrudeSteps.length - 1; i >= 0; i--) {
    mergeInputs.push(`ex${i}`);
  }
  mergeInputs.push('SourceGraphic');
  innerShadows.forEach((_, idx) => mergeInputs.push(`is${idx}`));
  if (specular) {
    mergeInputs.push('spSoft');
  }

  return (
    <filter
      id={pipeline.filterId}
      x="-12%"
      y="-45%"
      width="124%"
      height="190%"
      colorInterpolationFilters="sRGB"
    >
      {castShadows.map((s, idx) => (
        <React.Fragment key={`cs-${idx}`}>
          <feOffset in="SourceAlpha" dx={s.dx} dy={s.dy} result={`cs${idx}Off`} />
          <feGaussianBlur in={`cs${idx}Off`} stdDeviation={s.blur} result={`cs${idx}Blur`} />
          <feFlood floodColor={s.color} floodOpacity={s.opacity} result={`cs${idx}Flood`} />
          <feComposite in={`cs${idx}Flood`} in2={`cs${idx}Blur`} operator="in" result={`cs${idx}`} />
        </React.Fragment>
      ))}

      {rimEdges.map((r, idx) => {
        const hasBlur = Boolean(r.blur && r.blur > 0);
        const shapeIn = hasBlur ? `rm${idx}Blur` : `rm${idx}Off`;
        return (
          <React.Fragment key={`rm-${idx}`}>
            <feOffset in="SourceAlpha" dx={r.dx} dy={r.dy} result={`rm${idx}Off`} />
            {hasBlur && (
              <feGaussianBlur in={`rm${idx}Off`} stdDeviation={r.blur} result={`rm${idx}Blur`} />
            )}
            <feFlood floodColor={r.color} floodOpacity={r.opacity} result={`rm${idx}Flood`} />
            <feComposite in={`rm${idx}Flood`} in2={shapeIn} operator="in" result={`rm${idx}`} />
          </React.Fragment>
        );
      })}

      {extrudeSteps.map((st, idx) => {
        const s = st.shade.toFixed(2);
        return (
          <React.Fragment key={`ex-${idx}`}>
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values={`${s} 0 0 0 0  0 ${s} 0 0 0  0 0 ${s} 0 0  0 0 0 1 0`}
              result={`ex${idx}Col`}
            />
            <feOffset in={`ex${idx}Col`} dx={st.dx} dy={st.dy} result={`ex${idx}`} />
          </React.Fragment>
        );
      })}

      {innerShadows.map((ins, idx) => (
        <React.Fragment key={`is-${idx}`}>
          <feOffset in="SourceAlpha" dx={ins.dx} dy={ins.dy} result={`is${idx}Shift`} />
          <feComposite in="SourceAlpha" in2={`is${idx}Shift`} operator="out" result={`is${idx}Edge`} />
          <feGaussianBlur in={`is${idx}Edge`} stdDeviation={ins.blur} result={`is${idx}Blur`} />
          <feComposite in={`is${idx}Blur`} in2="SourceAlpha" operator="in" result={`is${idx}Mask`} />
          <feFlood floodColor={ins.color} floodOpacity={ins.opacity} result={`is${idx}Flood`} />
          <feComposite in={`is${idx}Flood`} in2={`is${idx}Mask`} operator="in" result={`is${idx}`} />
        </React.Fragment>
      ))}

      {specular && (
        <>
          <feGaussianBlur in="SourceAlpha" stdDeviation={specular.blur} result="spBlur" />
          <feSpecularLighting
            in="spBlur"
            surfaceScale={specular.surfaceScale}
            specularConstant={1.0}
            specularExponent={specular.exponent}
            lightingColor={specular.lightColor}
            result="spRaw"
          >
            <feDistantLight azimuth={specular.azimuth} elevation={specular.elevation} />
          </feSpecularLighting>
          <feComposite in="spRaw" in2="SourceAlpha" operator="in" result="spIn" />
          <feComponentTransfer in="spIn" result="spSoft">
            <feFuncA type="linear" slope={specular.opacity} />
          </feComponentTransfer>
        </>
      )}

      <feMerge>
        {mergeInputs.map((node) => (
          <feMergeNode key={node} in={node} />
        ))}
      </feMerge>
    </filter>
  );
};

/**
 * Mounts hidden SVG sculptural relief filters once for the live Soul Sanctum masthead.
 */
export const WordmarkReliefSvgDefs: React.FC = React.memo(() => (
  <svg
    aria-hidden="true"
    focusable="false"
    width="0"
    height="0"
    className="absolute w-0 h-0 overflow-hidden pointer-events-none"
  >
    <defs>
      {RELIEF_WORDMARK_STYLES.map((style) => (
        <React.Fragment key={style.id}>
          <ReliefFilterNode pipeline={style.light} />
          <ReliefFilterNode pipeline={style.dark} />
        </React.Fragment>
      ))}
      <ReliefFilterNode pipeline={VATICAN_ENTABLATURE_CROSS_PIPELINES.light} />
      <ReliefFilterNode pipeline={VATICAN_ENTABLATURE_CROSS_PIPELINES.dark} />
    </defs>
  </svg>
));

WordmarkReliefSvgDefs.displayName = 'WordmarkReliefSvgDefs';
