"use client";

import { useEffect, useRef } from "react";

const vertexShader = [
"#version 300 es",
"in vec2 aPosition; in vec2 aUv; uniform float uTime; uniform vec2 uPointer; uniform vec2 uResolution; out vec2 vUv; out float vLight; out float vDepth;",
"void main(){ vUv=aUv; float x=(aPosition.x-.5)*4.8; float y=(aPosition.y-.5)*2.9;",
"float waveA=sin(x*1.45+uTime*.52)*.16; float waveB=cos(y*2.1-uTime*.38)*.13; float waveC=sin((x+y)*1.8+uTime*.3)*.075;",
"float dx=cos(x*1.45+uTime*.52)*.23+cos((x+y)*1.8+uTime*.3)*.135; float dy=-sin(y*2.1-uTime*.38)*.27+cos((x+y)*1.8+uTime*.3)*.135;",
"vec2 pp=(uPointer-.5)*vec2(4.8,2.9); float d=distance(vec2(x,y),pp); float ripple=sin(d*5.0-uTime*2.0)*exp(-d*.8)*.14;",
"float z=waveA+waveB+waveC+ripple; dx+=cos(d*5.0-uTime*2.0)*exp(-d*.8)*.7; dy+=cos(d*5.0-uTime*2.0)*exp(-d*.8)*.5;",
"vec3 n=normalize(vec3(-dx,-dy,1.0)); vec3 lightDir=normalize(vec3(-.4,.65,1.0)); vLight=max(dot(n,lightDir),0.0);",
"float cameraZ=4.7-z; float perspective=3.4/cameraZ; float rx=x*.94+z*.22; float rz=z*.94-x*.22;",
"gl_Position=vec4(rx*perspective*(uResolution.y/uResolution.x),y*perspective,rz/8.0,1.0); vDepth=z; }"
].join("\n");

const fragmentShader = [
"#version 300 es",
"precision highp float; in vec2 vUv; in float vLight; in float vDepth; uniform float uTime; out vec4 outColor;",
"void main(){ vec2 w=vUv*vec2(260.0,170.0); float warp=smoothstep(.38,.5,abs(sin(w.x*3.14159))); float weft=smoothstep(.38,.5,abs(sin(w.y*3.14159)));",
"float crossing=mod(floor(w.x)+floor(w.y),2.0); float thread=mix(warp,weft,crossing); float grain=sin(w.x*19.0+w.y*7.0)*.025;",
"vec3 deep=vec3(.035,.075,.065); vec3 mid=vec3(.22,.34,.19); vec3 bright=vec3(.78,.84,.55);",
"float folds=.5+.5*sin(vUv.x*10.0+vUv.y*5.0+uTime*.12+vDepth*5.0); float shine=pow(max(vLight,0.0),2.0)*.75+folds*.18;",
"vec3 base=mix(deep,mid,smoothstep(.05,.95,folds)); base=mix(base,bright,thread*shine*.62); base+=grain+thread*.035;",
"float edge=smoothstep(0.0,.18,min(min(vUv.x,1.0-vUv.x),min(vUv.y,1.0-vUv.y))); base*=.42+edge*.58; outColor=vec4(base,1.0); }"
].join("\n");

function makeShader(gl: WebGL2RenderingContext, type: number, source: string) {
  const item=gl.createShader(type); if(!item) return null;
  gl.shaderSource(item,source); gl.compileShader(item);
  if(!gl.getShaderParameter(item,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(item));gl.deleteShader(item);return null;}
  return item;
}

export default function ThreadWorld(){
  const canvasRef=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=canvasRef.current;if(!canvas)return;
    const gl=canvas.getContext("webgl2",{alpha:false,antialias:true,powerPreference:"high-performance"});if(!gl)return;
    const vs=makeShader(gl,gl.VERTEX_SHADER,vertexShader),fs=makeShader(gl,gl.FRAGMENT_SHADER,fragmentShader);if(!vs||!fs)return;
    const program=gl.createProgram();if(!program)return;
    gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(program));return;}
    const columns=150,rows=100,vertices:number[]=[],indices:number[]=[];
    for(let y=0;y<=rows;y++)for(let x=0;x<=columns;x++)vertices.push(x/columns,y/rows,x/columns,y/rows);
    for(let y=0;y<rows;y++)for(let x=0;x<columns;x++){const a=y*(columns+1)+x,b=a+columns+1;indices.push(a,b,a+1,b,b+1,a+1);}
    const vao=gl.createVertexArray(),vbo=gl.createBuffer(),ibo=gl.createBuffer();if(!vao||!vbo||!ibo)return;
    gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(indices),gl.STATIC_DRAW);
    const pos=gl.getAttribLocation(program,"aPosition"),uv=gl.getAttribLocation(program,"aUv");
    gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,16,0);
    gl.enableVertexAttribArray(uv);gl.vertexAttribPointer(uv,2,gl.FLOAT,false,16,8);
    const timeLoc=gl.getUniformLocation(program,"uTime"),pointerLoc=gl.getUniformLocation(program,"uPointer"),resolutionLoc=gl.getUniformLocation(program,"uResolution");
    const pointer={x:.68,y:.5},target={x:.68,y:.5};
    const onPointer=(event:PointerEvent)=>{const rect=canvas.getBoundingClientRect();target.x=(event.clientX-rect.left)/rect.width;target.y=1-(event.clientY-rect.top)/rect.height;};
    canvas.addEventListener("pointermove",onPointer);
    let frame=0,start=performance.now(),width=0,height=0;
    const resize=()=>{const rect=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,1.5);width=Math.max(1,Math.floor(rect.width*dpr));height=Math.max(1,Math.floor(rect.height*dpr));if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;gl.viewport(0,0,width,height);}};
    const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
    let running=true;
    const draw=(now:number)=>{if(!running)return;pointer.x+=(target.x-pointer.x)*.045;pointer.y+=(target.y-pointer.y)*.045;
      gl.clearColor(.035,.045,.04,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);gl.bindVertexArray(vao);
      gl.uniform1f(timeLoc,(now-start)/1000);gl.uniform2f(pointerLoc,pointer.x,pointer.y);gl.uniform2f(resolutionLoc,width,height);
      gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_INT,0);frame=requestAnimationFrame(draw);};
    frame=requestAnimationFrame(draw);
    return()=>{running=false;cancelAnimationFrame(frame);observer.disconnect();canvas.removeEventListener("pointermove",onPointer);gl.deleteBuffer(vbo);gl.deleteBuffer(ibo);gl.deleteVertexArray(vao);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);};
  },[]);
  return <canvas ref={canvasRef} className="thread-world-canvas" aria-label="Interactive animated digital woven textile"/>;
}
