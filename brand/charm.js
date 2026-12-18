// Blender mesh of the tangerine charm. The Cycles render stays in place if WebGL is unavailable.
(async () => {
  if(window.pjDevice)return;
  const canvas = document.getElementById('model');
  const fallback = canvas.previousElementSibling;
  const gl = canvas.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:true});
  if(!gl)return;
  canvas.addEventListener('webglcontextlost',()=>{
    fallback.hidden=false;canvas.hidden=true;window.drawJejuCharm=null;
  });
  const response=await fetch('media/charm.bin');
  if(!response.ok)return;
  const data=await response.arrayBuffer();
  const [nv,ni]=new Uint32Array(data,0,2);
  if(8+14*nv+2*ni!==data.byteLength)return;
  const program=gl.createProgram();
  function shader(type,src){
    const sh=gl.createShader(type);
    gl.shaderSource(sh,src);gl.compileShader(sh);
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));
    gl.attachShader(program,sh);
  }
  shader(gl.VERTEX_SHADER,`
    attribute vec3 aPos,aNormal;
    attribute float material;
    uniform float yaw;
    varying vec3 N,point;
    varying float surface;
    void main(){
      float c=cos(yaw),s=sin(yaw);
      mat3 spin=mat3(c,s,0., -s,c,0., 0.,0.,1.);
      point=aPos/8000.;
      vec3 p=spin*point;
      N=spin*normalize(aNormal);surface=material;
      gl_Position=vec4(p.x/2.05,(p.z+1.74)/2.05,p.y*.4,1.);
    }`);
  shader(gl.FRAGMENT_SHADER,`
    precision highp float;
    varying vec3 N,point;
    varying float surface;
    float grain(vec3 p){
      p=fract(p*vec3(.1031,.1030,.0973));
      p+=dot(p,p.yzx+33.33);
      return fract((p.x+p.y)*p.z);
    }
    void main(){
      vec3 n=normalize(N),eye=vec3(0.,-1.,0.),sun=normalize(vec3(.62,-.54,.84));
      if(dot(n,eye)<0.)n=-n;
      float a=grain(floor(point*44.)),b=grain(floor(point*57.+12.));
      vec3 albedo=vec3(1.,.201,.005);
      float spec=.27;
      if(surface<.5){
        n=normalize(n+.115*(vec3(a,b,1.-a)-.5));
        albedo*=.91+.14*b;
      }else if(surface<1.5){albedo=vec3(.044,.21,.009);spec=.17;}
      else if(surface<2.5){albedo=vec3(.46,.45,.44);spec=1.45;}
      else if(surface<3.5){albedo=vec3(.98,.145,.002);spec=.11;}
      else {albedo=vec3(.23,.39,.03);spec=.05;}
      vec3 diffuse=vec3(.32,.345,.4)+vec3(1.18,1.,.78)*max(0.,dot(sun,n));
      float highlight=pow(max(0.,dot(n,normalize(sun+eye))),42.);
      float edge=pow(1.-max(0.,dot(n,eye)),3.)*.22;
      vec3 color=albedo*diffuse+spec*highlight+edge*vec3(.8,.76,.6);
      gl_FragColor=vec4(pow(color,vec3(.4545)),1.);
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
  gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Int16Array(data,8,nv*7),gl.STATIC_DRAW);
  for(const [name,count,offset] of [['aPos',3,0],['aNormal',3,6],['material',1,12]]){
    const a=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a,count,gl.SHORT,false,14,offset);
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(data,8+14*nv,ni),gl.STATIC_DRAW);
  const yaw=gl.getUniformLocation(program,'yaw');
  window.drawJejuCharm=angle=>{
    gl.uniform1f(yaw,angle);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES,ni,gl.UNSIGNED_SHORT,0);
  };
  window.drawJejuCharm(0);
  if(gl.getError()===gl.NO_ERROR)fallback.hidden=true;
})().catch(()=>{ /* Offline or limited GPU. Keep the rendered fallback. */ });
