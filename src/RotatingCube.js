import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function RotatingCube(){
    const cubeRef = useRef();

    useFrame((state, delta)=>{
        cubeRef.current.rotation.x += delta;
        cubeRef.current.rotation.y += delta;
    })
    return (
        <mesh ref={cubeRef} position={[0,0,0]}>
            <boxGeometry args={[1.5,1,5,1.5]} />
            <meshStandardMaterial color="#4fd1c5" />
        </mesh>
    )
}