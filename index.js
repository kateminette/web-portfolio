import * as THREE from "three";
import getLayer from "./getLayer.js";
import { OrbitControls } from "jsm/controls/OrbitControls.js";
import {GLTFLoader} from 'jsm/loaders/GLTFLoader.js';
// import { RGBELoader } from './three/examples/jsm/loaders/RGBELoader.js'; // //import { CSS2DRenderer } from 'three/examples/jsm/renderers/CSS2DRenderer';
//import { ArcballControls } from 'three/addons/controls/ArcballControls.js';


const w = window.innerWidth;
const h = window.innerHeight;
const scene = new THREE.Scene();
const currcam = new THREE.PerspectiveCamera(50, w / h, 1, 1000);
currcam.rotation.set(0,0,0);


//const lablerenderer = new CSS2DRenderer();
//lablerenderer.setSize(window.innerWidth, window.innerHeight);
//const camera2 = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
//camera2.position.x = -5;
//
//const camera3 = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
//camera3.position.z = 8;
//
//const camera4 = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
//camera4.position.y = -5;

const renderer = new THREE.WebGLRenderer({ alpha: true, preserveDrawingBuffer: true});
renderer.setSize(w, h);
document.body.appendChild(renderer.domElement);

renderer.shadows = true;
renderer.shadowType = 1;
renderer.shadowMap.enabled = true;
//const PCFShadowMap = 1;
renderer.setPixelRatio( window.devicePixelRatio );
renderer.toneMapping = 0;
renderer.toneMappingExposure = 1
renderer.useLegacyLights  = false;
renderer.toneMapping = THREE.NoToneMapping;
renderer.setClearColor(0x000000, 0);
//make sure three/build/three.module.js is over r152 or this feature is not available. 
renderer.outputColorSpace = THREE.SRGBColorSpace 

//let camarray = []
//camarray.push(camera1);
//camarray.push(camera2);
//camarray.push(camera3);
//camarray.push(camera4)
//let currcam = camarray[0];
//let camindex = 0;




const gltfLoader = new GLTFLoader;

//document.addEventListener('keydown', function(event) {
//  if (event.key === 'a') {
//    if (camindex == 3){
//      camindex = 0
//      currcam = camarray[camindex]
//    } else{
//    camindex = (camindex + 1);
//    currcam = camarray[camindex]};
//
//    console.log('a' + camindex);
//  } else if (event.key === 'd'){
//    if(camindex == 0){
//      camindex = 3
//      currcam = camarray[camindex]
//    } else {
//    camindex = (camindex - 1);
//    currcam = camarray[camindex]}
//    console.log("d" + camindex)
//  }
//});
gltfLoader.load("textplanetest.glb", (gltf) => {
  gltf.scene.position.set( 0, 0, -10 );
  
  const plane = gltf.scene;
    plane.traverse((child) => {
      if (child.ismesh) {
        child.geometry.center();
      }
    })
    scene.add(plane)
   //  plane.rotation.x += Math.PI / 3;
})

gltfLoader.load("scene (1).gltf", (gltf) => {
  gltf.scene.position.set( 0, -3, 0 );
  
  const plane = gltf.scene;
    plane.traverse((child) => {
      if (child.ismesh) {
        child.geometry.center();
        child.material.roughness = 0
        //plane.material.emissive.setHex(0xFF0000); 
        //plane.material.emissiveIntensity = 1; // Default is 1
        //plane.material.needsUpdate = true;
        //if (plane.getObjectByName = "middle_part003"){
        //child.object.emissiveIntensity = 2;
        //console.log("a")
        //}
      }
    })
    scene.add(plane)

    const animations = gltf.animations;
    const mixer = new THREE.AnimationMixer(plane)

    if (animations.length > 0) {
      const action = mixer.clipAction(animations[0]);
      action.play();
  }

  // Update the animation mixer on each frame
  const clock = new THREE.Clock();
  function animate() {
      requestAnimationFrame(animate);

      const delta = clock.getDelta();
      if (mixer) mixer.update(delta);

      // ... (rest of your animation loop)
  }

  animate();
   //  plane.rotation.x += Math.PI / 3;
})

gltfLoader.load("contact.glb",  (gltf) => {
  gltf.scene.position.set( -3, 0, -10 );
  
  const contact = gltf.scene;
    contact.traverse((child) => {
      if (child.ismesh) {
        child.geometry.center();
      }
    })
    // scene.add(contact)
   //  plane.rotation.x += Math.PI / 3;
})
//sketchbook 
gltfLoader.load("book.glb", (gltf) => {
  gltf.scene.position.set(0, 0, 10);
  gltf.scene.scale.set(0.5, 0.5, 0.5); 
  const book = gltf.scene;
    book.traverse((child) => {
      if (child.ismesh) {
        child.geometry.center();
      }
    })
    //scene.add(book)
})

gltfLoader.load("CSSplane.glb", (gltf) => {
  gltf.scene.position.set(0, 0, -7);
  gltf.scene.scale.set(1, 1, 1); 
  const CSSplane = gltf.scene;
    CSSplane.traverse((child) => {
      if (child.ismesh) {
        child.geometry.center();
      }
    })
    // scene.add(CSSplane)
})


gltfLoader.load("cap.glb", (gltf) => {
  gltf.scene.position.set( -10, 0, 0 );
  
  const cap = gltf.scene;
  //material.map.colorSpace = THREE.LinearSRGBColorSpace
  cap.rotation.y += Math.PI / -2;
    cap.traverse((child) => {
      if (child.ismesh) {
        child.geometry.center();
      }
    })
    // scene.add(cap)
})

// nentendo ds
gltfLoader.load("DSn.glb", (gltf) => {
  gltf.scene.position.set( -4, -3, 1.5 );
  
  const nends = gltf.scene;
  //material.map.colorSpace = THREE.LinearSRGBColorSpace
  nends.rotation.y += Math.PI / -2;
    nends.traverse((child) => {
      if (child.ismesh) {
        child.geometry.center();
      }
    })
    // scene.add(nends)
})

function getRandomIntInclusive(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min; // The maximum is inclusive and the minimum is inclusive
  }
  for (let i = 0; i < 5; i++) {
gltfLoader.load("jelly.glb", (gltf) => {

  
  const num = getRandomIntInclusive(.5, 2)
  gltf.scene.position.set( getRandomIntInclusive(10, 50), getRandomIntInclusive(10, -10), getRandomIntInclusive(15, -15) );
  const jelly = gltf.scene;
  gltf.scene.scale.set(num,num,num);
    jelly.traverse((child) => {
      if (child.ismesh) {
        child.geometry.center();
      }
    })
   
    scene.add(jelly)
    
    const animations = gltf.animations;
    const mixer = new THREE.AnimationMixer(jelly)

    if (animations.length > 0) {
      const action = mixer.clipAction(animations[0]);
      action.play();
  }

  // Update the animation mixer on each frame
  const clock = new THREE.Clock() ;
  function animate() {
      requestAnimationFrame(animate);
      let num = getRandomIntInclusive(0, 1) 
      const delta = (clock.getDelta() );
      if (mixer) mixer.update(delta);

      // ... (rest of your animation loop)
  }

  animate();
}) } 

const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshStandardMaterial({
  color: 0xFFBBD8FF,
});
const cube = new THREE.Mesh(geometry, material);
//scene.add(cube);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0xffffff, .5 );
scene.add(hemiLight);
const light = new THREE.PointLight( 0xffffff, 1, 0 );
light.position.set( 0, 50, 0 );
scene.add( light );

const biglight = new THREE.AmbientLight( 0x404040 ); // soft white light
scene.add( biglight );
 //Sprites BG
const gradientBackground = getLayer({
  hue: .5,
  numSprites: 8,
  opacity: 0.2,
  radius: 20,
  size: 70,
  z: -50.5,
});
scene.add(gradientBackground);

const lightBackground = getLayer({
  hue: 0.5,
  numSprites: 8,
  opacity: 0.2,
  radius: 20,
  size: 70,
  z: 50.5,
});
scene.add(lightBackground);

const threebackgroundlight = getLayer({
  hue: 0.5,
  numSprites: 8,
  opacity: 0.2,
  radius: 20,
  size: 70,
  z: 50.5,
});
threebackgroundlight.rotation.y += Math.PI / -2;
scene.add(threebackgroundlight);

const lastbackgroundlight = getLayer({
  hue: 0.5,
  numSprites: 8,
  opacity: 0.2,
  radius: 20,
  size: 70,
  z: 50.5,
});
lastbackgroundlight.rotation.y += Math.PI / 2;

scene.add(lastbackgroundlight);

// const ocean = new THREE.TextureLoader().load("img.jpg")
scene.background = new THREE.Color(0x000030)

/// functions for rotation

function posrotation(){
  let r = scene.rotation.y + Math.PI / 2;
  let clock = new THREE.Clock();
  function animate() {
    if (scene.rotation.y < r){
      requestAnimationFrame(animate);
        const delta = clock.getDelta();
        scene.rotation.y += delta * .6
        if(clock.elapsedTime > 2.65){
          clock = null 
          
          return
        }
    } else {
      
      clock = null
      return 1;  
    }
    renderer.render(scene, currcam);
      
  }
  animate(); 
}

function negitiverotation(){
  let r = scene.rotation.y - Math.PI / 2;
  let clock = new THREE.Clock();
  function animate() {
      if (scene.rotation.y > r){ 
        requestAnimationFrame(animate);
        const delta = clock.getDelta();
        scene.rotation.y = scene.rotation.y - (delta * .6)
        //console.log(clock)
        if(clock.elapsedTime > 2.7){
          
          clock = null 
          console.log("ABORT")
          return
        }
    } else {
      console.log("brrrooooooooo dude")
      clock = null
      return 1;  
    }
      renderer.render(scene, currcam);
      // ... (rest of your animation loop)
  }
  animate();  
  console.log("brrrrrrooooooooooo out of animation function not posrot fungtion");
  return
}

/// functions for raycasting 
const raycaster = new THREE.Raycaster();
raycaster.layers = new THREE.Layers();

console.log(raycaster)
document.addEventListener('mousedown', onMouseDown);

console.log(scene.children)
function onMouseDown(event){
  console.log("Mick mouse")
  const coords = new THREE.Vector2(
    (event.clientX / renderer.domElement.clientWidth) * 2 - 1,
    -((event.clientY / renderer.domElement.clientHeight) * 2 - 1),
  );

  raycaster.setFromCamera(coords, currcam);

 const intersections = raycaster.intersectObjects(scene.children, true);
 if (intersections.length > 0) {
   const selectedObject = intersections[0].object;
  //  const color = new THREE.Color(Math.random(), Math.random(), Math.random());
  //  selectedObject.material.color = color;
   console.log(`${selectedObject.name} was clicked!`);
   if (selectedObject.name === "CSSPlane"){
    var modal = document.getElementById("CSSplaneModal");
    var span = document.getElementsByClassName("close")[0];
    modal.style.display = "block";
    span.onclick = function() {
      modal.style.display = "none";
    }
    window.onclick = function(event) {
      if (event.target == modal) {
        modal.style.display = "none";
      }
    }
     
  }
 }
 if (intersections.length > 0) {
  const selectedObject = intersections[0].object;
 //  const color = new THREE.Color(Math.random(), Math.random(), Math.random());
 //  selectedObject.material.color = color;
  console.log(`${selectedObject.name} was clicked!`);
  if (selectedObject.name === "GD_Plane"){
   var modal = document.getElementById("GDPlane");
   var span = document.getElementsByClassName("close")[0];
   modal.style.display = "block";
   span.onclick = function() {
     modal.style.display = "none";
   }
   window.onclick = function(event) {
     if (event.target == modal) {
       modal.style.display = "none";
     }
   }
    
 }
}
if (intersections.length > 0) {
  const selectedObject = intersections[0].object;
 //  const color = new THREE.Color(Math.random(), Math.random(), Math.random());
 //  selectedObject.material.color = color;
  console.log(`${selectedObject.name} was clicked!`);
  if (selectedObject.name === "School_Plane"){
   var modal = document.getElementById("School_Plane");
   var span = document.getElementsByClassName("close")[0];
   modal.style.display = "block";
   span.onclick = function() {
     modal.style.display = "none";
   }
   window.onclick = function(event) {
     if (event.target == modal) {
       modal.style.display = "none";
     }
   }
    
 }
}

}

// roatate on button click 
document.addEventListener('keydown', function(event){
  if (event.key === 'a'){
    // scene.rotation.y += .05
    // scene.rotation.y += Math.PI / 2;
    negitiverotation()
    console.log("a" + scene.rotation.y + '\n this has been stoped?' )
  }
  else if  (event.key === 'd'){
    //scene.rotation.y += Math.PI / -2;
    posrotation()
    console.log("d" + scene.rotation.y)
  }
  else if (event.key === " " ){
    console.log(scene.rotation.y)
  }
})


renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.NoToneMapping;

//THREE.NoColorSpace = ""
//THREE.SRGBColorSpace = "srgb"
//THREE.LinearSRGBColorSpace = "srgb-linear"


const ctrls = new OrbitControls(currcam, renderer.domElement);
ctrls.enableDamping = true;
ctrls.enablePan = true;
ctrls.enableZoom = true;

function animate(t = 0) {
  //scene.rotation.y = t * .0001
  requestAnimationFrame(animate);
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.02;
  renderer.render(scene, currcam);
  ctrls.update();
}

animate();

function handleWindowResize() {
  currcam.aspect = window.innerWidth / window.innerHeight;
  currcam.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', handleWindowResize, false);