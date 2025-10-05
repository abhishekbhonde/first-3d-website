import './App.css';
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import RotatingCube from './RotatingCube';

function App() {
  return (
    <div style={{height:"100vh", width:"100vw", backgroundColor:"#0a0a0a"}}>
      // in canvas specify camera position. 
      <Canvas camera={{position:[3,3,3]}}>
        // if you want to add light

          <ambientLight intensity={2}/>
          <directionalLight position={[2,2,2]} intensity={1}/>

          // render our 3d object here
          <RotatingCube/>

          // adjust camera position 

          <OrbitControls enableZoom={true}/>
                </Canvas>    
          <div
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          color: "white",
          fontFamily: "sans-serif",
          fontSize: "20px",
        }}
      >
        🚀 My First 3D Website  
        <br />
        Built with React Three Fiber
      </div>

  
    </div>
  );
}

export default App;
