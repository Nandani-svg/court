


(function() {

var canvas = document.getElementById('c');
var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.type = THREE.ACESFilmicToneMapping;

var scene = new THREE.Scene();
scene.background = new THREE.Color(0x7ec8e3);
scene.fog = new THREE.Fog(0x7ec8e3, 50, 100);

 var camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 200);
 camera.position.set(0, 10, 20);
 camera.lookAt(0, 5, 0);


 function makeRoughTex(w, h) {
var cv = document.createElement('canvas');
cv.width = w; cv.height = h;
var ctx = cv.getContext('2d');

ctx.fillStyle = '#c9b896';
ctx.fillRect(0, 0, w, h);


ctx.globalAlpha = 0.15;
for (var i = 0; i < 800; i++) {
    var g = Math.floor(120 + Math.random() * 100);
     ctx.fillStyle = 'rgb(' + g + ',' + (g - 8) + ',' + (g - 25) + ')';
     var bx = Math.random() * w;
     var by = Math.random() * h;
     ctx.fillRect(bx, by, Math.random() * 12 + 3, Math.random() * 12 + 3);
}


ctx.globalAlpha = 0.08;
ctx.strokeStyle = '#6a5a40';
ctx.lineWidth = 2;
for (var y = 0; y < h; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
     ctx.lineTo(w, y + (Math.random() - 0.5) * 3);
     ctx.stroke();
}
ctx.globalAlpha = 1;

var tex = new THREE.CanvasTexture(cv);
tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
return tex;
 }

var stoneTex = makeRoughTex(256, 256);


var stone = new THREE.MeshLambertMaterial({ map: stoneTex, color: 0xd8cbb0 });
var wall = new THREE.MeshLambertMaterial({ color: 0xe0d6c2 });
var darkWall = new THREE.MeshLambertMaterial({ color: 0xb0a68e });
var roofCol = new THREE.MeshLambertMaterial({ color: 0xc4b48a });
var darkM = new THREE.MeshLambertMaterial({ color: 0x333333 });
var doorCol = new THREE.MeshLambertMaterial({ color: 0x3a2810 });


scene.add(new THREE.AmbientLight(0x99aacc, 0.8));

var sun = new THREE.DirectionalLight(0xfff0cc, 1.6);
sun.position.set(12, 22, 18);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -35;
sun.shadow.camera.right = 35;
sun.shadow.camera.top = 25;
sun.shadow.camera.bottom = -5;
scene.add(sun);


var fill = new THREE.DirectionalLight(0xaabbdd, 0.4);
fill.position.set(-8, 8, -5);
scene.add(fill);


var ground = new THREE.Mesh(
new THREE.PlaneGeometry(100, 100),
new THREE.MeshLambertMaterial({ color: 0x4e7a30 })
);
ground.rotation.x = -Math.PI / 2;
ground.receivesShadow = true;
scene.add(ground);


var pave = new THREE.Mesh(
    new THREE.BoxGeometry(44, 0.15, 20),
    new THREE.MeshLambertMaterial({ color: 0xb5a888 })
);
pave.position.set(0, 0.08, 12);
pave.receiveShadow = true;
scene.add(pave);


var bld = new THREE.Group();
scene.add(bld);


var stepSizes = [
    [30, 0.6, 4],
    [27, 0.6, 3.5],
    [24, 0.6, 3],
];
for (var s = 0; s < 3; s++) {
var ss = stepSizes[s];
var step = new THREE.Mesh(new THREE.BoxGeometry(ss[0], ss[1], ss[2]), stone);
step.position.set(0, s * 0.6 + 0.3, 8.5 - s * 1.3);
step.castShadow = true;
step.receiveShadow = true;
bld.add(step);
}


var center = new THREE.Mesh(new THREE.BoxGeometry(20, 13, 12), wall);
center.position.set(0, 6.5, -1);
center.castShadow = true;
center.receiveShadow = true;
bld.add(center);


var frontFace = new THREE.Mesh(new THREE.BoxGeometry(22, 13, 1), darkWall);
frontFace.position.set(0, 6.5, 5.2);
frontFace.castShadow = true;
bld.add(frontFace);


var nCols = 8;
var sp = 2.6;
var x0 = -(nCols - 1) * sp / 2;

for (var i = 0; i < nCols; i++) {
var cx = x0 + i * sp;


var col = new THREE.Mesh(
      new THREE.CylinderGeometry(0.4, 0.5, 8, 6),
      wall
        );
col.position.set(cx, 6.6, 6);
col.castShadow = true;
bld.add(col);


var cb = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.5, 1.4), stone);
cb.position.set(cx, 2.85, 6);
bld.add(cb);


 var ct = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.5, 1.3), stone);
    ct.position.set(cx, 10.85, 6);
    bld.add(ct);
  }


  var beam = new THREE.Mesh(new THREE.BoxGeometry(25, 1.2, 3), stone);
    beam.position.set(0, 11.7, 6);
    beam.castShadow = true;
    bld.add(beam);


var triShape = new THREE.Shape();
triShape.moveTo(-13, 0);
triShape.lineTo(0, 5);
triShape.lineTo(13, 0);
triShape.lineTo(-13, 0);

var triGeo = new THREE.ExtrudeGeometry(triShape, { depth: 2.8, bevelEnabled: false });
var pediment = new THREE.Mesh(triGeo, roofCol);
pediment.position.set(0, 12.3, 4.6);
pediment.castShadow = true;
bld.add(pediment);


var dome = new THREE.Mesh(
     new THREE.SphereGeometry(5, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2),
     roofCol
);
dome.position.set(0, 12.6, -1);
dome.castShadow = true;
bld.add(dome);


var drum = new THREE.Mesh(
     new THREE.CylinderGeometry(5.2, 5.5, 2.5, 10),
     stone
);
drum.position.set(0, 11.8, -1);
bld.add(drum);


for (var d = 0; d < 8; d++) {
    var a = (d / 8) * Math.PI * 2;
    var mp = new THREE.Mesh(
         new THREE.BoxGeometry(0.5, 2, 0.5),
         wall
    );
mp.position.set(Math.cos(a) * 4.8, 11.6, Math.sin(a) * 4.8 - 1);
bld.add(mp);
}


var wL = new THREE.Mesh(new THREE.BoxGeometry(9, 11, 12), wall);
wL.position.set(-16, 5.5, -1);
wL.castShadow = true;
wL.receiveShadow = true;
bld.add(wL);


var wLR = new THREE.Mesh(new THREE.BoxGeometry(10, 0.7, 13), roofCol);
wLR.position.set(-16, 11.2, -1);
wLR.castShadow = true;
bld.add(wLR);


for (var lc = 0; lc < 3; lc++) {
var lcol = new THREE.Mesh(
     new THREE.CylinderGeometry(0.3, 0.35, 6, 6),
     wall
    );
    lcol.position.set(-13.5 - lc * 1.8, 5.6, 5.5);
    lcol.castShadow = true;
    bld.add(lcol);
  }


var wR =  new THREE.Mesh(new THREE.BoxGeometry(9, 11, 12), wall);
wR.position.set(16, 5.5, -1);
wR.castShadow = true;
wR.receiveShadow = true;
bld.add(wR);

 var wRR = new THREE.Mesh(new THREE.BoxGeometry(10, 0.7, 13), roofCol);
 wRR.position.set(16, 11.2, -1);
 wRR.castShadow = true;
 bld.add(wRR);

for (var rc = 0; rc < 3; rc++) {
    var rcol = new THREE.Mesh(
         new THREE.CylinderGeometry(0.3, 0.35, 6, 6),
         wall
    );
    rcol.position.set(13.5 + rc * 1.8, 5.6, 5.5);
    rcol.castShadow = true;
    bld.add(rcol);
  }
  
  
var corrL = new THREE.Mesh(new THREE.BoxGeometry(5, 9, 10), wall);
corrL.position.set(-10.5, 4.5, -1);
corrL.castShadow = true;
bld.add(corrL);

var corrR = new THREE.Mesh(new THREE.BoxGeometry(5, 9, 10), wall);
corrR.position.set(10.5, 4.5, -1);
corrR.castShadow = true;
bld.add(corrR);


for  (var wr = 0; wr < 2; wr++) {
   for (var wc = 0; wc < 4; wc++) {
    var win = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 2, 0.3), 
darkM
    );
    win.position.set(-4.2 + wc * 2.8, 5 + wr * 3.2, 5.35);
    bld.add(win);
}
}


for (var side = -1; side <= 1; side += 2) {
    for (var ww = 0; ww < 3; ww++) {
      var wingWin = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 1.8, 0.3),
      darkM
        );
    wingWin.position.set(side * (13 + ww * 2.2), 6, 5.5);
    bld.add(wingWin);
    }
}


 var door = new THREE.Mesh(new THREE.BoxGeometry(3, 4.5, 0.4), doorCol);
 door.position.set(0, 4.85, 5.8);
 bld.add(door);


 var arch = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.8, 0.3), stone);
 arch.position.set(0, 7.3, 5.85);
 bld.add(arch);
 
 
 var emblem = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, 1.2, 0.2, 8),
        new THREE.MeshLambertMaterial({ color: 0xbfa24a })
 );
emblem.rotation.x = Math.PI / 2;
emblem.position.set(0, 14.5, 5.8);
bld.add(emblem);


var emblemInner = new THREE.Mesh(
    new THREE.CylinderGeometry(0.7, 0.7, 0.25, 8),
      new THREE.MeshLambertMaterial({ color: 0x8a6d1e })
);
emblemInner.rotation.x = Math.PI / 2;
emblemInner.position.set(0, 14.5, 5.9);
bld.add(emblemInner);


var pole = new THREE.Mesh(
     new THREE.CylinderGeometry(0.07, 0.1, 7, 4),
        new THREE.MeshLambertMaterial({ color: 0x777777 })
      );
pole.position.set(0, 21, -1);
bld.add(pole);


// Indian flag - three horizontal stripes (top to bottom: Saffron, White, Green)
var flagSaffron = new THREE.Mesh(
  new THREE.BoxGeometry(2.5, 0.5, 0.07),
  new THREE.MeshLambertMaterial({ color: 0xff9933 })
);
flagSaffron.position.set(1.3, 24.25, -1);
bld.add(flagSaffron);

var flagWhite = new THREE.Mesh(
  new THREE.BoxGeometry(2.5, 0.5, 0.07),
  new THREE.MeshLambertMaterial({ color: 0xffffff })
);
flagWhite.position.set(1.3, 23.75, -1);
bld.add(flagWhite);

var flagGreen = new THREE.Mesh(
  new THREE.BoxGeometry(2.5, 0.5, 0.07),
  new THREE.MeshLambertMaterial({ color: 0x138808 })
);
flagGreen.position.set(1.3, 23.25, -1);
bld.add(flagGreen);

// Ashoka Chakra (blue wheel) in the center of the white stripe
var chakra = new THREE.Mesh(
  new THREE.TorusGeometry(0.18, 0.04, 8, 24),
  new THREE.MeshLambertMaterial({ color: 0x000080 })
);
chakra.position.set(1.3, 23.75, -0.92);
bld.add(chakra);

// Chakra hub
var chakraHub = new THREE.Mesh(
  new THREE.CylinderGeometry(0.03, 0.03, 0.1, 8),
  new THREE.MeshLambertMaterial({ color: 0x000080 })
);
chakraHub.rotation.x = Math.PI / 2;
chakraHub.position.set(1.3, 23.75, -0.92);
bld.add(chakraHub);


for (var  bw = -20; bw <= 20; bw += 2) {
 if (Math.abs(bw) < 5) continue;
  var post = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 1.5, 0.3),
      stone
    );
    post.position.set(bw, 0.75, 18);
    post.castShadow = true;
    bld.add(post);
  }    

var rail1 = new THREE.Mesh(new THREE.BoxGeometry(15, 0.2, 0.2), stone);
rail1.position.set(-12.5, 1.3, 18);
bld.add(rail1);
var rail2 = new THREE.Mesh(new THREE.BoxGeometry(15, 0.2, 0.2), stone);
rail2.position.set(12.5, 1.3, 18);
bld.add(rail2);


var dragging = false;
var prev = { x: 0, y: 0 };
var rotY = 0, rotX = 0.35;
var tRotY = 0, tRotX = 0.35;
var dist = 38, tDist = 38;
var autoRot = true;

canvas.addEventListener('mousedown', function (e) {
  dragging = true;
  autoRot = false;
  prev.x = e.clientX;
  prev.y = e.clientY;
});
window.addEventListener('mousemove', function (e) {
  if (!dragging) return;
 tRotY += (e.clientX - prev.x) * 0.006;
    tRotX = Math.max(0.05, Math.min(0.9, tRotX + (e.clientY - prev.y) * 0.004));
    prev.x = e.clientX;
    prev.y = e.clientY;
  });
window.addEventListener('mouseup', function () { dragging = false; });

canvas.addEventListener('wheel', function (e) {
 tDist = Math.max(16, Math.min(65, tDist + e.deltaY * 0.04));
}, { passive: true });

canvas.addEventListener('touchstart', function (e) {
  autoRot = false;
  if (e.touches.length == 1) {
 prev.x = e.touches[0].clientX;
      prev.y = e.touches[0].clientY;
      dragging = true;
    }
  });
canvas.addEventListener('touchmove', function (e) {
    if (e.touches.length === 1 && dragging) {
      tRotY += (e.touches[0].clientX - prev.x) * 0.006;
      tRotX = Math.max(0.05, Math.min(0.9, tRotX + (e.touches[0].clientY - prev.y) * 0.004));
      prev.x = e.touches[0].clientX;
      prev.y = e.touches[0].clientY;
    }
    e.preventDefault();
  }, { passive: false });
  canvas.addEventListener('touchend', function () { dragging = false; });
  
window.addEventListener('resize', function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
  
  
 function animate() {
    requestAnimationFrame(animate);
    
if (autoRot) tRotY += 0.0015;

rotY += (tRotY - rotY) * 0.05;
rotX += (tRotX - rotX) * 0.05;
dist += (tDist - dist) * 0.05;

camera.position.x = Math.sin(rotY) * dist * Math.cos(rotX);
camera.position.z = Math.cos(rotY) * dist * Math.cos(rotX);
camera.position.y = Math.sin(rotX) * dist + 3;
camera.lookAt(0, 6, 0);

renderer.render(scene, camera);
 }

 animate();

})();