const canvas = document.querySelector("#satinCanvas");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

if (canvas && !reduceMotion.matches) {
  const start = () => {
    const gl = canvas.getContext("webgl", { alpha:false, antialias:false, powerPreference:"low-power" });
    if (!gl) return;
    const compile = (type, source) => { const shader=gl.createShader(type); gl.shaderSource(shader,source); gl.compileShader(shader); return shader; };
    const vertex = compile(gl.VERTEX_SHADER, `attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`);
    const fragment = compile(gl.FRAGMENT_SHADER, `precision mediump float;varying vec2 uv;uniform float t;uniform vec2 r;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);}
      float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+7.1;a*=.5;}return v;}
      float cloth(vec2 q){float n=fbm(q*1.45+vec2(t*.018,-t*.012));float folds=sin(q.x*3.5+n*3.2+t*.045)*.48+sin(q.x*7.2-q.y*1.35+n*2.1-t*.03)*.22;return folds+n*.42;}
      void main(){vec2 q=(uv-.5)*vec2(r.x/r.y,1.);float h=cloth(q);float hx=cloth(q+vec2(.006,0.))-h;float hy=cloth(q+vec2(0.,.006))-h;vec3 normal=normalize(vec3(-hx*22.,-hy*22.,1.));vec3 light=normalize(vec3(-.42,.55,.72));float diffuse=max(dot(normal,light),0.);float spec=pow(max(dot(reflect(-light,normal),vec3(0.,0.,1.)),0.),22.);float vignette=smoothstep(1.05,.15,length(q));vec3 base=vec3(.008,.009,.01);vec3 col=base+vec3(.055,.05,.04)*diffuse+vec3(.34,.27,.13)*spec*.23;col+=vec3(.035,.03,.022)*h*vignette;gl_FragColor=vec4(col*vignette,1.);}`);
    const program=gl.createProgram(); gl.attachShader(program,vertex); gl.attachShader(program,fragment); gl.linkProgram(program); gl.useProgram(program);
    const buffer=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buffer); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
    const position=gl.getAttribLocation(program,"p"); gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
    const time=gl.getUniformLocation(program,"t"), resolution=gl.getUniformLocation(program,"r"); let frame=0,started=performance.now();
    const resize=()=>{const d=Math.min(devicePixelRatio||1,1.5),w=Math.round(canvas.clientWidth*d),h=Math.round(canvas.clientHeight*d);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);}gl.uniform2f(resolution,w,h);};
    const render=now=>{resize();gl.uniform1f(time,(now-started)/1000);gl.drawArrays(gl.TRIANGLES,0,6);frame=requestAnimationFrame(render);};
    const visibility=()=>{cancelAnimationFrame(frame);if(!document.hidden){started=performance.now();frame=requestAnimationFrame(render);}};
    addEventListener("resize",resize,{passive:true});document.addEventListener("visibilitychange",visibility);frame=requestAnimationFrame(render);canvas.classList.add("is-live");
  };
  (window.requestIdleCallback || ((fn)=>setTimeout(fn,120)))(start);
}
