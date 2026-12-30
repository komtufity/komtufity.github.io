/**
 * Hardware-only WebGL2 gate for the File Cabinet.
 *
 * A live canvas is mounted only when a hardware-accelerated WebGL2 context is
 * available. Software rasterisers (SwiftShader, WARP, llvmpipe, ...) are
 * rejected, and any probe failure simply routes to the static plate fallback.
 */

export type GpuFailureReason = 'unavailable' | 'software' | 'error';

export type GpuProbe =
  | {
      readonly ok: true;
      readonly canvas: HTMLCanvasElement;
      readonly context: WebGL2RenderingContext;
      readonly renderer: string;
      readonly vendor: string;
    }
  | {
      readonly ok: false;
      readonly reason: GpuFailureReason;
      readonly renderer: string;
    };

export const SOFTWARE_RENDERER_RE =
  /(swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic|warp|mesa offscreen)/i;

function readRenderer(gl: WebGL2RenderingContext): { renderer: string; vendor: string } {
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const renderer = ext
    ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
    : String(gl.getParameter(gl.RENDERER));
  const vendor = ext
    ? String(gl.getParameter(ext.UNMASKED_VENDOR_WEBGL))
    : String(gl.getParameter(gl.VENDOR));
  return { renderer, vendor };
}

function release(gl: WebGL2RenderingContext): void {
  try {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    // ignore
  }
}

export function probeHardwareWebGL2(): GpuProbe {
  let canvas: HTMLCanvasElement;
  try {
    canvas = document.createElement('canvas');
  } catch {
    return { ok: false, reason: 'unavailable', renderer: 'none' };
  }

  const attrs: WebGLContextAttributes = {
    alpha: false,
    antialias: true,
    depth: true,
    stencil: false,
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
    powerPreference: 'high-performance',
    failIfMajorPerformanceCaveat: true,
  };

  let gl: WebGL2RenderingContext | null = null;
  let error: unknown = null;
  try {
    gl = canvas.getContext('webgl2', attrs);
  } catch (err) {
    error = err;
  }

  if (gl) {
    const { renderer, vendor } = readRenderer(gl);
    if (SOFTWARE_RENDERER_RE.test(`${renderer} ${vendor}`)) {
      release(gl);
      return { ok: false, reason: 'software', renderer };
    }
    return { ok: true, canvas, context: gl, renderer, vendor };
  }

  // Distinguish "browser refused because the GPU is software/blocked" from
  // "WebGL2 is simply unavailable" with one non-rendering diagnostic probe.
  try {
    const diag = document.createElement('canvas').getContext('webgl2', {
      ...attrs,
      failIfMajorPerformanceCaveat: false,
    });
    if (diag) {
      const { renderer, vendor } = readRenderer(diag);
      release(diag);
      if (SOFTWARE_RENDERER_RE.test(`${renderer} ${vendor}`)) {
        return { ok: false, reason: 'software', renderer };
      }
      return { ok: false, reason: 'unavailable', renderer };
    }
  } catch (err) {
    error = error ?? err;
  }

  return {
    ok: false,
    reason: error ? 'error' : 'unavailable',
    renderer: 'none',
  };
}
