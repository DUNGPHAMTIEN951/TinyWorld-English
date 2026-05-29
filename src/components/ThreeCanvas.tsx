/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Html } from "@react-three/drei";
import * as THREE from "three";
import { useStore, VOCABULARY_DATA } from "../store";
import { VocabularyWord } from "../types";
import gsap from "gsap";

// --- 3D COMPOSITE MODEL HANDLERS ---

function ModelComposer({ id, color }: { id: string; color: string }) {
  switch (id) {
    case "apple":
      return <AppleModel color={color} />;
    case "orange":
      return <OrangeModel color={color} />;
    case "banana":
      return <BananaModel color={color} />;
    case "grapes":
      return <GrapesModel color={color} />;
    case "strawberry":
      return <StrawberryModel color={color} />;
    case "cat":
      return <CatModel color={color} />;
    case "dog":
      return <DogModel color={color} />;
    case "rabbit":
      return <RabbitModel color={color} />;
    case "bear":
      return <BearModel color={color} />;
    case "pig":
      return <PigModel color={color} />;
    case "fish":
      return <FishModel color={color} />;
    case "crab":
      return <CrabModel color={color} />;
    case "starfish":
      return <StarfishModel color={color} />;
    case "whale":
      return <WhaleModel color={color} />;
    case "octopus":
      return <OctopusModel color={color} />;
    case "lion":
      return <LionModel color={color} />;
    case "elephant":
      return <ElephantModel color={color} />;
    case "monkey":
      return <MonkeyModel color={color} />;
    case "zebra":
      return <ZebraModel color={color} />;
    case "giraffe":
      return <GiraffeModel color={color} />;
    default:
      return (
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <meshStandardMaterial color={color} roughness={0.3} />
        </mesh>
      );
  }
}

function AppleModel({ color }: { color: string }) {
  return (
    <group>
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[0.46, 30, 24]} />
        <meshStandardMaterial color={color} roughness={0.15} metalness={0.1} />
      </mesh>
      {/* Apple stem */}
      <mesh position={[0, 0.44, 0]} rotation={[0.1, 0, 0.2]} castShadow>
        <cylinderGeometry args={[0.035, 0.035, 0.25, 8]} />
        <meshStandardMaterial color="#78350F" />
      </mesh>
      {/* Green leaf */}
      <mesh position={[0.12, 0.48, 0.08]} rotation={[0.2, 0.4, 0.3]} castShadow>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color="#10B981" />
      </mesh>
    </group>
  );
}

function OrangeModel({ color }: { color: string }) {
  return (
    <group>
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[0.48, 28, 24]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
      {/* Orange tiny core & leaf */}
      <mesh position={[0, 0.46, 0]} castShadow>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshStandardMaterial color="#047857" />
      </mesh>
    </group>
  );
}

function BananaModel({ color }: { color: string }) {
  return (
    <group rotation={[0, 0, -0.4]}>
      <mesh position={[0, 0, 0]} rotation={[0, 0, 0.1]} castShadow>
        <cylinderGeometry args={[0.12, 0.1, 0.7, 6]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
      <mesh position={[-0.08, 0.3, 0]} rotation={[0, 0, -0.3]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 0.35, 6]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
      <mesh position={[0.1, -0.3, 0]} rotation={[0, 0, -0.3]} castShadow>
        <cylinderGeometry args={[0.1, 0.04, 0.25, 6]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
      {/* Brown bottom tip */}
      <mesh position={[0.15, -0.42, 0]} castShadow>
        <sphereGeometry args={[0.04, 6, 6]} />
        <meshStandardMaterial color="#451A03" />
      </mesh>
    </group>
  );
}

function GrapesModel({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.15, 0]} castShadow><sphereGeometry args={[0.15, 12, 12]} /><meshStandardMaterial color={color} /></mesh>
      <mesh position={[-0.14, 0.08, 0.14]} castShadow><sphereGeometry args={[0.15, 12, 12]} /><meshStandardMaterial color={color} /></mesh>
      <mesh position={[0.14, 0.08, -0.14]} castShadow><sphereGeometry args={[0.15, 12, 12]} /><meshStandardMaterial color={color} /></mesh>
      <mesh position={[-0.1, -0.1, -0.08]} castShadow><sphereGeometry args={[0.15, 12, 12]} /><meshStandardMaterial color={color} /></mesh>
      <mesh position={[0.1, -0.1, 0.08]} castShadow><sphereGeometry args={[0.15, 12, 12]} /><meshStandardMaterial color={color} /></mesh>
      <mesh position={[0, -0.22, 0]} castShadow><sphereGeometry args={[0.15, 12, 12]} /><meshStandardMaterial color={color} /></mesh>
      {/* Stem */}
      <mesh position={[0, 0.3, 0]} rotation={[0.4, 0, 0.2]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.2, 8]} />
        <meshStandardMaterial color="#451A03" />
      </mesh>
    </group>
  );
}

function StrawberryModel({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, -0.04, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <coneGeometry args={[0.38, 0.72, 20]} />
        <meshStandardMaterial color={color} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.32, 0]} castShadow>
        <coneGeometry args={[0.22, 0.12, 8]} />
        <meshStandardMaterial color="#059669" />
      </mesh>
      {/* Small spot decorations */}
      <mesh position={[0, 0.12, 0.22]} scale={[0.025, 0.045, 0.025]}><sphereGeometry args={[1, 6, 6]} /><meshStandardMaterial color="#FEF08A" /></mesh>
      <mesh position={[-0.12, 0.06, 0.16]} scale={[0.025, 0.045, 0.025]}><sphereGeometry args={[1, 6, 6]} /><meshStandardMaterial color="#FEF08A" /></mesh>
      <mesh position={[0.12, 0.06, 0.16]} scale={[0.025, 0.045, 0.025]}><sphereGeometry args={[1, 6, 6]} /><meshStandardMaterial color="#FEF08A" /></mesh>
    </group>
  );
}

function CatModel({ color }: { color: string }) {
  return (
    <group>
      {/* Cat head */}
      <mesh position={[0, 0.18, 0]} castShadow>
        <boxGeometry args={[0.62, 0.52, 0.52]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Pointy ears */}
      <mesh position={[-0.22, 0.46, 0]} rotation={[0, 0, 0.2]} castShadow>
        <coneGeometry args={[0.16, 0.26, 4]} />
        <meshStandardMaterial color="#D97706" />
      </mesh>
      <mesh position={[0.22, 0.46, 0]} rotation={[0, 0, -0.2]} castShadow>
        <coneGeometry args={[0.16, 0.26, 4]} />
        <meshStandardMaterial color="#D97706" />
      </mesh>
      {/* Eyes */}
      <mesh position={[-0.13, 0.22, 0.27]}><sphereGeometry args={[0.07, 8, 8]} /><meshStandardMaterial color="#FFF" /></mesh>
      <mesh position={[-0.13, 0.22, 0.32]}><sphereGeometry args={[0.035, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      <mesh position={[0.13, 0.22, 0.27]}><sphereGeometry args={[0.07, 8, 8]} /><meshStandardMaterial color="#FFF" /></mesh>
      <mesh position={[0.13, 0.22, 0.32]}><sphereGeometry args={[0.035, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      {/* Nose */}
      <mesh position={[0, 0.1, 0.28]}><sphereGeometry args={[0.045, 8, 8]} /><meshStandardMaterial color="#F472B6" /></mesh>
      {/* Cat body */}
      <mesh position={[0, -0.22, -0.08]} castShadow>
        <boxGeometry args={[0.52, 0.42, 0.72]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}

function DogModel({ color }: { color: string }) {
  return (
    <group>
      {/* Dog head */}
      <mesh position={[0, 0.2, 0.12]} castShadow>
        <boxGeometry args={[0.58, 0.52, 0.52]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Ears left & right */}
      <mesh position={[-0.3, 0.16, 0.12]} rotation={[0, 0, 0.2]} castShadow>
        <boxGeometry args={[0.1, 0.35, 0.2]} />
        <meshStandardMaterial color="#451A03" />
      </mesh>
      <mesh position={[0.3, 0.16, 0.12]} rotation={[0, 0, -0.2]} castShadow>
        <boxGeometry args={[0.1, 0.35, 0.2]} />
        <meshStandardMaterial color="#451A03" />
      </mesh>
      {/* Snout */}
      <mesh position={[0, 0.08, 0.4]} castShadow>
        <boxGeometry args={[0.22, 0.18, 0.18]} />
        <meshStandardMaterial color="#FFF" />
      </mesh>
      <mesh position={[0, 0.14, 0.49]}><sphereGeometry args={[0.05, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      {/* Eyes */}
      <mesh position={[-0.12, 0.24, 0.38]}><sphereGeometry args={[0.05, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      <mesh position={[0.12, 0.24, 0.38]}><sphereGeometry args={[0.05, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      {/* Body */}
      <mesh position={[0, -0.22, -0.1]} castShadow>
        <boxGeometry args={[0.5, 0.45, 0.78]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}

function RabbitModel({ color }: { color: string }) {
  return (
    <group>
      {/* Head */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <sphereGeometry args={[0.32, 16, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Long ears */}
      <group position={[-0.14, 0.5, 0]}>
        <mesh castShadow><boxGeometry args={[0.08, 0.4, 0.06]} /><meshStandardMaterial color={color} /></mesh>
        <mesh position={[0, 0, 0.012]}><boxGeometry args={[0.04, 0.28, 0.04]} /><meshStandardMaterial color="#F472B6" /></mesh>
      </group>
      <group position={[0.14, 0.5, 0]}>
        <mesh castShadow><boxGeometry args={[0.08, 0.4, 0.06]} /><meshStandardMaterial color={color} /></mesh>
        <mesh position={[0, 0, 0.012]}><boxGeometry args={[0.04, 0.28, 0.04]} /><meshStandardMaterial color="#F472B6" /></mesh>
      </group>
      {/* Eyes */}
      <mesh position={[-0.1, 0.22, 0.22]}><sphereGeometry args={[0.04, 8, 8]} /><meshStandardMaterial color="#EF4444" /></mesh>
      <mesh position={[0.1, 0.22, 0.22]}><sphereGeometry args={[0.04, 8, 8]} /><meshStandardMaterial color="#EF4444" /></mesh>
      {/* Body & tail */}
      <mesh position={[0, -0.2, -0.1]} castShadow>
        <sphereGeometry args={[0.38, 16, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, -0.26, -0.46]} castShadow>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}

function BearModel({ color }: { color: string }) {
  return (
    <group>
      {/* Round teddy bear head */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <sphereGeometry args={[0.38, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      <mesh position={[-0.28, 0.52, 0]} rotation={[0, 0, 0.4]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.1, 10]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      <mesh position={[0.28, 0.52, 0]} rotation={[0, 0, -0.4]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.1, 10]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      {/* Round snout */}
      <mesh position={[0, 0.18, 0.3]} castShadow>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color="#D97706" />
      </mesh>
      <mesh position={[0, 0.2, 0.41]}><sphereGeometry args={[0.038, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      {/* Big bear body */}
      <mesh position={[0, -0.24, -0.08]} castShadow>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
    </group>
  );
}

function PigModel({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.15, 0.08]} castShadow>
        <boxGeometry args={[0.5, 0.45, 0.45]} />
        <meshStandardMaterial color={color} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.06, 0.32]} castShadow>
        <boxGeometry args={[0.18, 0.12, 0.1]} />
        <meshStandardMaterial color="#EC4899" />
      </mesh>
      {/* Piggy Ears */}
      <mesh position={[-0.2, 0.36, 0.04]} rotation={[0, 0, 0.3]} castShadow>
        <coneGeometry args={[0.08, 0.2, 4]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0.2, 0.36, 0.04]} rotation={[0, 0, -0.3]} castShadow>
        <coneGeometry args={[0.08, 0.2, 4]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, -0.18, -0.1]} castShadow>
        <boxGeometry args={[0.55, 0.42, 0.74]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}

function FishModel({ color }: { color: string }) {
  return (
    <group>
      {/* Fish main bodies */}
      <mesh scale={[1.35, 0.85, 0.32]} castShadow>
        <sphereGeometry args={[0.42, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.2} />
      </mesh>
      {/* Tail fin */}
      <mesh position={[-0.72, 0, 0]} rotation={[0, 0, -Math.PI / 4]} castShadow>
        <coneGeometry args={[0.2, 0.45, 3]} />
        <meshStandardMaterial color="#EF4444" />
      </mesh>
      {/* Eye */}
      <mesh position={[0.26, 0.1, 0.22]}><sphereGeometry args={[0.08, 8, 8]} /><meshStandardMaterial color="#FFF" /></mesh>
      <mesh position={[0.26, 0.1, 0.28]}><sphereGeometry args={[0.04, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
    </group>
  );
}

function CrabModel({ color }: { color: string }) {
  return (
    <group>
      <mesh scale={[1.3, 0.65, 1.1]} castShadow>
        <sphereGeometry args={[0.32, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.2} />
      </mesh>
      {/* Left Pinching Claw */}
      <mesh position={[-0.4, 0.18, 0.26]} rotation={[0.9, 0.2, 0]} castShadow>
        <boxGeometry args={[0.18, 0.18, 0.22]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Right Claw */}
      <mesh position={[0.4, 0.18, 0.26]} rotation={[0.9, -0.2, 0]} castShadow>
        <boxGeometry args={[0.18, 0.18, 0.22]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Two stalk eyes */}
      <group position={[-0.12, 0.3, 0.26]}>
        <mesh castShadow><cylinderGeometry args={[0.025, 0.025, 0.18, 6]} /><meshStandardMaterial color={color} /></mesh>
        <mesh position={[0, 0.09, 0]}><sphereGeometry args={[0.045, 8, 8]} /><meshStandardMaterial color="#FFF" /></mesh>
        <mesh position={[0, 0.09, 0.025]}><sphereGeometry args={[0.022, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      </group>
      <group position={[0.12, 0.3, 0.26]}>
        <mesh castShadow><cylinderGeometry args={[0.025, 0.025, 0.18, 6]} /><meshStandardMaterial color={color} /></mesh>
        <mesh position={[0, 0.09, 0]}><sphereGeometry args={[0.045, 8, 8]} /><meshStandardMaterial color="#FFF" /></mesh>
        <mesh position={[0, 0.09, 0.025]}><sphereGeometry args={[0.022, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      </group>
    </group>
  );
}

function StarfishModel({ color }: { color: string }) {
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh castShadow><sphereGeometry args={[0.2, 16, 16]} /><meshStandardMaterial color={color} /></mesh>
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i * Math.PI * 2) / 5;
        return (
          <mesh 
            key={i} 
            position={[Math.sin(angle) * 0.32, Math.cos(angle) * 0.32, 0]} 
            rotation={[0, 0, -angle]}
            castShadow
          >
            <coneGeometry args={[0.12, 0.5, 8]} />
            <meshStandardMaterial color={color} roughness={0.3} />
          </mesh>
        );
      })}
      {/* Eyes */}
      <mesh position={[-0.06, 0.04, 0.16]}><sphereGeometry args={[0.026, 6, 6]} /><meshStandardMaterial color="#000" /></mesh>
      <mesh position={[0.06, 0.04, 0.16]}><sphereGeometry args={[0.026, 6, 6]} /><meshStandardMaterial color="#000" /></mesh>
    </group>
  );
}

function WhaleModel({ color }: { color: string }) {
  return (
    <group>
      <mesh scale={[1.42, 0.95, 0.95]} castShadow>
        <sphereGeometry args={[0.6, 24, 18]} />
        <meshStandardMaterial color={color} roughness={0.15} />
      </mesh>
      <mesh position={[-0.9, 0.08, 0]} scale={[0.9, 0.38, 0.32]} rotation={[0, 0, 0.15]} castShadow>
        <boxGeometry args={[0.45, 0.45, 0.45]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[-1.15, 0.18, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <coneGeometry args={[0.14, 0.36, 4]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* White belly panel */}
      <mesh position={[0, -0.2, 0]} scale={[1.15, 0.45, 0.85]} receiveShadow>
        <sphereGeometry args={[0.42, 16, 16]} />
        <meshStandardMaterial color="#FFF" roughness={0.4} />
      </mesh>
      {/* Smiley eyes */}
      <mesh position={[0.36, 0.12, 0.42]}><sphereGeometry args={[0.04, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      <mesh position={[0.36, 0.12, -0.42]}><sphereGeometry args={[0.04, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
    </group>
  );
}

function OctopusModel({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.26, 0]} castShadow>
        <sphereGeometry args={[0.42, 20, 16]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
      {/* Googly eyes */}
      <group position={[-0.15, 0.28, 0.35]}>
        <mesh><sphereGeometry args={[0.07, 8, 8]} /><meshStandardMaterial color="#FFF" /></mesh>
        <mesh position={[0, 0, 0.04]}><sphereGeometry args={[0.035, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      </group>
      <group position={[0.15, 0.28, 0.35]}>
        <mesh><sphereGeometry args={[0.07, 8, 8]} /><meshStandardMaterial color="#FFF" /></mesh>
        <mesh position={[0, 0, 0.04]}><sphereGeometry args={[0.035, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      </group>
      {/* Eight wiggling cylinder tentacles */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const ratio = (i * Math.PI * 2) / 8;
        return (
          <group key={i} position={[Math.sin(ratio) * 0.2, -0.05, Math.cos(ratio) * 0.2]} rotation={[0.35, ratio, 0.15]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.07, 0.04, 0.45, 8]} />
              <meshStandardMaterial color={color} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function LionModel({ color }: { color: string }) {
  return (
    <group>
      {/* Golden body */}
      <mesh position={[0, -0.18, -0.05]} castShadow>
        <boxGeometry args={[0.5, 0.42, 0.76]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
      {/* Huge Brown Mane */}
      <mesh position={[0, 0.18, 0.18]} castShadow>
        <boxGeometry args={[0.78, 0.72, 0.45]} />
        <meshStandardMaterial color="#78350F" roughness={0.5} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.2, 0.32]} castShadow>
        <boxGeometry args={[0.48, 0.45, 0.32]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
      {/* White Snout */}
      <mesh position={[0, 0.06, 0.45]} castShadow>
        <boxGeometry args={[0.22, 0.16, 0.12]} />
        <meshStandardMaterial color="#FFF" />
      </mesh>
      {/* Nose */}
      <mesh position={[0, 0.1, 0.52]}><sphereGeometry args={[0.045, 6, 6]} /><meshStandardMaterial color="#000" /></mesh>
      {/* Eyes */}
      <mesh position={[-0.11, 0.24, 0.45]}><sphereGeometry args={[0.05, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      <mesh position={[0.11, 0.24, 0.45]}><sphereGeometry args={[0.05, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      {/* Cute ears */}
      <mesh position={[-0.22, 0.5, 0.18]} rotation={[0, 0, 0.2]} castShadow>
        <boxGeometry args={[0.12, 0.12, 0.1]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0.22, 0.5, 0.18]} rotation={[0, 0, -0.2]} castShadow>
        <boxGeometry args={[0.12, 0.12, 0.1]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}

function ElephantModel({ color }: { color: string }) {
  return (
    <group>
      {/* Strong heavy body */}
      <mesh position={[0, -0.15, -0.1]} castShadow>
        <boxGeometry args={[0.74, 0.65, 0.95]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
      {/* Big Head */}
      <mesh position={[0, 0.26, 0.18]} castShadow>
        <boxGeometry args={[0.55, 0.52, 0.48]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
      {/* Giant flat grey Ears left & right */}
      <mesh position={[-0.4, 0.28, 0.12]} rotation={[0, -0.2, 0.15]} castShadow>
        <boxGeometry args={[0.08, 0.45, 0.38]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
      <mesh position={[0.4, 0.28, 0.12]} rotation={[0, 0.2, -0.15]} castShadow>
        <boxGeometry args={[0.08, 0.45, 0.38]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
      {/* Elephant Trunk curve up */}
      <mesh position={[0, -0.05, 0.46]} rotation={[0.4, 0, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.05, 0.5, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, -0.22, 0.54]} rotation={[1.1, 0, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.045, 0.35, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* White Tusks left & right */}
      <mesh position={[-0.14, -0.05, 0.43]} rotation={[1.1, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.015, 0.28, 6]} />
        <meshStandardMaterial color="#FFF" />
      </mesh>
      <mesh position={[0.14, -0.05, 0.43]} rotation={[1.1, -0.2, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.015, 0.28, 6]} />
        <meshStandardMaterial color="#FFF" />
      </mesh>
      {/* Small black eyes */}
      <mesh position={[-0.16, 0.28, 0.4]}><sphereGeometry args={[0.045, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      <mesh position={[0.16, 0.28, 0.4]}><sphereGeometry args={[0.045, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
    </group>
  );
}

function MonkeyModel({ color }: { color: string }) {
  return (
    <group>
      {/* Brown monkey body */}
      <mesh position={[0, -0.2, 0]} castShadow>
        <boxGeometry args={[0.45, 0.42, 0.45]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      {/* Round head */}
      <mesh position={[0, 0.16, 0]} castShadow>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      {/* Sweet monkey round ears */}
      <mesh position={[-0.32, 0.18, 0]} rotation={[0, 0, 0.35]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.06, 10]} />
        <meshStandardMaterial color="#D97706" />
      </mesh>
      <mesh position={[0.32, 0.18, 0]} rotation={[0, 0, -0.35]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.06, 10]} />
        <meshStandardMaterial color="#D97706" />
      </mesh>
      {/* Cute monkey face mask */}
      <mesh position={[0, 0.1, 0.16]} castShadow scale={[1.3, 1, 0.5]}>
        <sphereGeometry args={[0.18, 12, 12]} />
        <meshStandardMaterial color="#FED7AA" />
      </mesh>
      {/* Monkey eyes */}
      <mesh position={[-0.08, 0.16, 0.22]}><sphereGeometry args={[0.038, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      <mesh position={[0.08, 0.16, 0.22]}><sphereGeometry args={[0.038, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      {/* Small banana in hand! */}
      <group position={[0.18, -0.16, 0.25]} rotation={[0, 0.2, 0.8]}>
        <mesh castShadow><cylinderGeometry args={[0.04, 0.03, 0.18, 6]} /><meshStandardMaterial color="#EAB308" /></mesh>
      </group>
    </group>
  );
}

function ZebraModel({ color }: { color: string }) {
  return (
    <group>
      {/* Zebra striped body */}
      <mesh position={[0, -0.2, -0.05]} castShadow>
        <boxGeometry args={[0.48, 0.42, 0.76]} />
        <meshStandardMaterial color="#FFF" roughness={0.3} />
      </mesh>
      {/* Procedural stripes overlays on body */}
      {[-0.2, 0, 0.2].map((z, idx) => (
        <mesh key={idx} position={[0, -0.19, -0.05 + z]} castShadow>
          <boxGeometry args={[0.495, 0.43, 0.06]} />
          <meshStandardMaterial color={color} />
        </mesh>
      ))}
      {/* Striped neck */}
      <mesh position={[0, 0.18, 0.22]} rotation={[-0.2, 0, 0]} castShadow>
        <boxGeometry args={[0.22, 0.48, 0.26]} />
        <meshStandardMaterial color="#FFF" />
      </mesh>
      {/* Slices on neck */}
      <mesh position={[0, 0.18, 0.22]} rotation={[-0.2, 0, 0]} castShadow>
        <boxGeometry args={[0.235, 0.1, 0.27]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.4, 0.35]} castShadow>
        <boxGeometry args={[0.24, 0.24, 0.42]} />
        <meshStandardMaterial color="#FFF" />
      </mesh>
      {/* Black snout */}
      <mesh position={[0, 0.34, 0.54]} castShadow>
        <boxGeometry args={[0.20, 0.14, 0.1]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Zebra eyes */}
      <mesh position={[-0.13, 0.43, 0.42]}><sphereGeometry args={[0.045, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      <mesh position={[0.13, 0.43, 0.42]}><sphereGeometry args={[0.045, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
    </group>
  );
}

function GiraffeModel({ color }: { color: string }) {
  return (
    <group>
      {/* Golden body */}
      <mesh position={[0, -0.28, -0.05]} castShadow>
        <boxGeometry args={[0.45, 0.38, 0.65]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      {/* Extremely long giraffe neck */}
      <mesh position={[0, 0.35, 0.18]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 1.1, 8]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      {/* Spots on neck */}
      {[-0.1, 0.15, 0.4].map((y, idx) => (
        <mesh key={idx} position={[0, 0.05 + y * 1.2, 0.2 + (y * 0.05)]} scale={[1.1, 0.8, 1.1]}>
          <sphereGeometry args={[0.1, 6, 6]} />
          <meshStandardMaterial color="#92400E" />
        </mesh>
      ))}
      {/* Giraffe Head */}
      <mesh position={[0, 0.94, 0.24]} castShadow>
        <boxGeometry args={[0.2, 0.18, 0.3]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Cute ears & horns */}
      <mesh position={[-0.12, 1.04, 0.14]} rotation={[0, 0, 0.4]} castShadow>
        <coneGeometry args={[0.04, 0.15, 4]} />
        <meshStandardMaterial color="#92400E" />
      </mesh>
      <mesh position={[0.12, 1.04, 0.14]} rotation={[0, 0, -0.4]} castShadow>
        <coneGeometry args={[0.04, 0.15, 4]} />
        <meshStandardMaterial color="#92400E" />
      </mesh>
      {/* Large black eyes */}
      <mesh position={[-0.11, 0.96, 0.3]}><sphereGeometry args={[0.038, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
      <mesh position={[0.11, 0.96, 0.3]}><sphereGeometry args={[0.038, 8, 8]} /><meshStandardMaterial color="#000" /></mesh>
    </group>
  );
}

// --- WORLD ENVIRONMENT FILLERS (SCENERY) ---

function Scenery({ category }: { category: string }) {
  if (category === "garden") {
    // Render trees and flowers
    return (
      <group>
        {/* Soft pastel fence poles */}
        {[-3.5, 3.5].map((x, idx) => (
          <group key={idx} position={[x, 0, 0]}>
            <mesh position={[0, 0.4, -2]} castShadow>
              <cylinderGeometry args={[0.08, 0.08, 0.8, 8]} />
              <meshStandardMaterial color="#D7C49E" />
            </mesh>
            <mesh position={[0, 0.4, 2]} castShadow>
              <cylinderGeometry args={[0.08, 0.08, 0.8, 8]} />
              <meshStandardMaterial color="#D7C49E" />
            </mesh>
          </group>
        ))}

        {/* Dynamic green trees in background */}
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
          <group position={[-3, 1, -2.5]}>
            <mesh position={[0, -0.4, 0]} castShadow>
              <cylinderGeometry args={[0.15, 0.2, 1.2, 8]} />
              <meshStandardMaterial color="#78350F" />
            </mesh>
            <mesh position={[0, 0.5, 0]} castShadow>
              <sphereGeometry args={[0.7, 16, 16]} />
              <meshStandardMaterial color="#059669" flatShading />
            </mesh>
          </group>
        </Float>

        <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.2}>
          <group position={[3, 0.8, -2.8]}>
            <mesh position={[0, -0.3, 0]} castShadow>
              <cylinderGeometry args={[0.12, 0.16, 1, 8]} />
              <meshStandardMaterial color="#78350F" />
            </mesh>
            <mesh position={[0, 0.4, 0]} castShadow>
              <sphereGeometry args={[0.6, 16, 16]} />
              <meshStandardMaterial color="#10B981" flatShading />
            </mesh>
          </group>
        </Float>

        {/* Tiny sweet flowers scattered */}
        {[
          [-1.5, -1.8], [1.8, -1.5], [-2.5, 1.5], [2.7, 1.2], [0, -2.4]
        ].map(([x, z], i) => (
          <group key={i} position={[x, 0.02, z]}>
            {/* Flower stem node */}
            <mesh>
              <cylinderGeometry args={[0.015, 0.015, 0.1, 6]} />
              <meshStandardMaterial color="#059669" />
            </mesh>
            {/* Flower core */}
            <mesh position={[0, 0.06, 0]}>
              <sphereGeometry args={[0.06, 8, 8]} />
              <meshStandardMaterial color="#FBBF24" />
            </mesh>
            {/* Flower Petals */}
            <mesh position={[0, 0.065, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.04, 0.14, 6]} />
              <meshStandardMaterial color="#FFF" side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}
      </group>
    );
  }

  if (category === "pet") {
    // Doghouse and playing items
    return (
      <group>
        {/* Cute simplified dog house on the left background */}
        <group position={[-2.8, 0, -2]}>
          {/* Main walls */}
          <mesh position={[0, 0.45, 0]} castShadow>
            <boxGeometry args={[1, 0.9, 1]} />
            <meshStandardMaterial color="#D7C49E" />
          </mesh>
          {/* Triangular Roof mesh */}
          <mesh position={[0, 1.05, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
            <boxGeometry args={[0.82, 0.82, 1.1]} />
            <meshStandardMaterial color="#EF4444" />
          </mesh>
          {/* Cute door hole */}
          <mesh position={[0, 0.25, 0.51]}>
            <boxGeometry args={[0.45, 0.5, 0.02]} />
            <meshStandardMaterial color="#451A03" />
          </mesh>
        </group>

        {/* Small colorful ball ornament rolling around */}
        <Float speed={3} rotationIntensity={1.5} floatIntensity={0.5}>
          <group position={[2.5, 0.15, -1.5]}>
            <mesh castShadow>
              <sphereGeometry args={[0.22, 16, 16]} />
              <meshStandardMaterial color="#EC4899" roughness={0.2} />
            </mesh>
            {/* Striped ring */}
            <mesh rotation={[Math.PI / 4, 0, 0]}>
              <ringGeometry args={[0.225, 0.24, 16]} />
              <meshStandardMaterial color="#3B82F6" side={THREE.DoubleSide} />
            </mesh>
          </group>
        </Float>
      </group>
    );
  }

  if (category === "sea") {
    // Seashells, underwater rocks, and bubble flows
    return (
      <group>
        {/* Soft yellow ocean floor rocks */}
        <group position={[-2.5, 0.12, -2]}>
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[0.4, 8, 8]} />
            <meshStandardMaterial color="#B5A988" roughness={0.8} />
          </mesh>
        </group>
        <group position={[2.8, 0.08, -1.8]}>
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[0.3, 8, 8]} />
            <meshStandardMaterial color="#B5A988" roughness={0.8} />
          </mesh>
        </group>

        {/* Floating seaweed tubes */}
        {[
          [-2.2, -1.2, 0.5], [2.4, -0.8, -0.4], [-3, 0.8, -1.5], [2.8, 1.2, 1.5]
        ].map(([x, z, scaleY], i) => (
          <Float key={i} speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
            <group position={[x, 0.4, z]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.06, 0.08, 0.8, 6]} />
                <meshStandardMaterial color="#0D9488" roughness={0.4} flatShading />
              </mesh>
            </group>
          </Float>
        ))}

        {/* Floating ocean floor star stars */}
        <mesh position={[-1.5, 0.01, 1.8]} rotation={[Math.PI / 2, 0, 0.5]}>
          <sphereGeometry args={[0.08, 5, 2]} />
          <meshStandardMaterial color="#FB923C" />
        </mesh>
      </group>
    );
  }

  if (category === "animals") {
    return (
      <group>
        {/* Soft desert/safari rocks */}
        <group position={[-2.8, 0.1, -1.5]}>
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[0.35, 8, 8]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.8} />
          </mesh>
        </group>
        <group position={[2.5, 0.08, -2.4]}>
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[0.45, 8, 8]} />
            <meshStandardMaterial color="#CBD5E1" roughness={0.9} />
          </mesh>
        </group>

        {/* Tall safari acacia tree styled mesh */}
        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.15}>
          <group position={[2.8, 0.7, -1.2]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.05, 0.1, 1.4, 8]} />
              <meshStandardMaterial color="#78350F" />
            </mesh>
            {/* Flat Savannah canopy levels */}
            <mesh position={[0, 0.7, 0]} castShadow>
              <boxGeometry args={[1.5, 0.2, 1.2]} />
              <meshStandardMaterial color="#15803D" roughness={0.5} />
            </mesh>
            <mesh position={[0.2, 0.85, -0.1]} castShadow>
              <boxGeometry args={[1.0, 0.15, 0.8]} />
              <meshStandardMaterial color="#166534" roughness={0.5} />
            </mesh>
          </group>
        </Float>

        {/* Tiny dry/yellow grass weeds scattered */}
        {[
          [-1.5, -1.8], [1.8, -1.5], [-2.4, 1.4], [1.2, -2.2]
        ].map(([x, z], i) => (
          <group key={i} position={[x, 0, z]}>
            <mesh position={[-0.05, 0.1, 0]} rotation={[0, 0, 0.2]} castShadow>
              <cylinderGeometry args={[0.01, 0.015, 0.2, 4]} />
              <meshStandardMaterial color="#EAB308" />
            </mesh>
            <mesh position={[0.05, 0.12, 0]} rotation={[0, 0, -0.15]} castShadow>
              <cylinderGeometry args={[0.01, 0.015, 0.25, 4]} />
              <meshStandardMaterial color="#CA8A04" />
            </mesh>
          </group>
        ))}
      </group>
    );
  }

  return null;
}

// --- INTERACTIVE INDIVIDUAL 3D ITEM WRAPPER ---

interface ModelWrapperProps {
  word: VocabularyWord;
  isFocused: boolean;
  onSelect: (word: VocabularyWord) => void;
}

function InteractiveModel({ word, isFocused, onSelect }: ModelWrapperProps) {
  const { challengeEnabled } = useStore();
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  // Apply cursor pointer when hovered
  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "default";
    return () => {
      document.body.style.cursor = "default";
    };
  }, [hovered]);

  // Handle bouncy spring / elastic jump when this specific word is chosen!
  useEffect(() => {
    if (isFocused && groupRef.current) {
      // Trigger a dramatic GSAP physical jump and rotation spin
      gsap.fromTo(
        groupRef.current.position,
        { y: word.position[1] },
        { 
          y: word.position[1] + 1.2, 
          duration: 0.35, 
          yoyo: true, 
          repeat: 1, 
          ease: "power1.out" 
        }
      );
      
      gsap.fromTo(
        groupRef.current.rotation,
        { y: 0 },
        { 
          y: Math.PI * 2, 
          duration: 0.7, 
          ease: "power2.out" 
        }
      );
    }
  }, [isFocused, word.position]);

  // Gentle floating animation per item when not active
  useFrame((state) => {
    if (groupRef.current && !isFocused) {
      // Floating offset based on item's id to desynchronize them
      const offset = word.id.charCodeAt(0) * 0.1;
      groupRef.current.position.y = 
        word.position[1] + Math.sin(state.clock.elapsedTime * 1.8 + offset) * 0.08;
      
      // Slight smooth spinning rotation
      groupRef.current.rotation.y = 
        Math.sin(state.clock.elapsedTime * 0.4 + offset) * 0.15;
    }
  });

  // Calculate actual scale based on item default scale and hover state
  const baseScale = typeof word.scale === "number" ? word.scale : 1;
  const currentScale = hovered ? baseScale * 1.22 : baseScale;

  return (
    <group 
      ref={groupRef} 
      position={word.position}
      scale={[currentScale, currentScale, currentScale]}
    >
      {/* Invisible larger click target sphere for easy interaction */}
      <mesh 
        onClick={(e) => {
          e.stopPropagation();
          onSelect(word);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
        }}
        visible={false}
      >
        <sphereGeometry args={[0.75, 12, 12]} />
      </mesh>

      {/* Main Composite Child-Friendly mesh model element */}
      <group>
        <ModelComposer id={word.id} color={word.color} />
      </group>

      {/* Glow highlight under the active/hovered 3D element */}
      {(hovered || isFocused) && (
        <mesh position={[0, -0.38, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <ringGeometry args={[0.25, 0.45, 16]} />
          <meshBasicMaterial 
            color={isFocused ? "#FBBF24" : word.color} 
            transparent 
            opacity={isFocused ? 0.75 : 0.4} 
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* FLOATING TEXT BADGE OVER THE MODEL (Pointer events disabled on Html labels) */}
      <Html 
        distanceFactor={6} 
        position={[0, 1.1, 0]} 
        center 
        className="pointer-events-none select-none transition-all duration-300 transform scale-100"
      >
        <div 
          className={`px-3 py-1 bg-white border-2 rounded-full shadow-md text-slate-800 flex items-center gap-1.5 whitespace-nowrap transition-all duration-300 ${
            isFocused 
              ? "border-yellow-400 scale-110 shadow-lg translate-y-[-4px]" 
              : hovered 
                ? "border-amber-300 scale-105" 
                : "border-slate-200 opacity-90"
          }`}
        >
          <span className="text-base">{word.emoji}</span>
          <span className="text-xs md:text-sm font-black uppercase tracking-tight">
            {challengeEnabled ? "❓" : word.word}
          </span>
        </div>
      </Html>
    </group>
  );
}

// --- MAIN CANVAS COMPONENT ---

export default function ThreeCanvas() {
  const { activeCategory, currentWord, selectWord } = useStore();

  const handleSelectWord = (word: VocabularyWord) => {
    selectWord(word);
  };

  if (!activeCategory) return null;

  // Filter vocabulary corresponding to the chosen active zone category
  const filteredWords = VOCABULARY_DATA.filter((w) => w.category === activeCategory);

  // Set visual colors depending on category theme
  const getEnvironmentProps = () => {
    switch (activeCategory) {
      case "garden":
        return {
          floorColor: "#A7F3D0", // Emerald Green base turf
          skyColor: "#F0FDF4",   // Soft light green sky tone
          ambientStrength: 0.8,
          fogColor: "#D1FAE5"
        };
      case "pet":
        return {
          floorColor: "#FDE68A", // Soft pastel yellow/wooden floor board
          skyColor: "#FFFBEB",   // Warm sunshine tone
          ambientStrength: 0.85,
          fogColor: "#FEF3C7"
        };
      case "sea":
        return {
          floorColor: "#A5F3FC", // Light ocean sandy bed teal
          skyColor: "#ECFEFF",   // Turquoise oceanic deep tone
          ambientStrength: 0.9,
          fogColor: "#CFFAFE"
        };
      case "animals":
        return {
          floorColor: "#BBF7D0", // Light lime safari green base
          skyColor: "#FEF08A",   // Soft savanna sunrise yellow tone
          ambientStrength: 0.85,
          fogColor: "#FEF9C3"
        };
    }
  };

  const env = getEnvironmentProps();

  return (
    <div className="absolute inset-0 z-10 w-full h-full">
      <Canvas
        camera={{ position: [0, 2.5, 4.5], fov: 50 }}
        shadows
        gl={{ antialias: true, alpha: false }}
        style={{ background: env.skyColor }}
      >
        {/* Soft, friendly fog system for immersive atmosphere */}
        <fog attach="fog" args={[env.fogColor, 5, 12]} />

        {/* --- LIGHTS --- */}
        <ambientLight intensity={env.ambientStrength} />
        
        {/* Sun-like Directional light emitting warm shadows */}
        <directionalLight
          position={[5, 6, 4]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-far={15}
          shadow-camera-left={-4}
          shadow-camera-right={4}
          shadow-camera-top={4}
          shadow-camera-bottom={-4}
        />

        {/* Soft fill point lights */}
        <pointLight position={[-4, 3, -2]} intensity={0.4} />

        {/* --- 3D ENVIRONMENT GROUND GRID --- */}
        <group position={[0, 0, 0]}>
          {/* Main rounded styled island ground turf */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow castShadow position={[0, -0.01, 0]}>
            <cylinderGeometry args={[4, 4.1, 0.2, 32]} />
            <meshStandardMaterial color={env.floorColor} roughness={0.7} />
          </mesh>

          {/* Under-shadow cylinder outline */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]}>
            <cylinderGeometry args={[4.05, 4.05, 0.05, 32]} />
            <meshBasicMaterial color="#475569" transparent opacity={0.15} />
          </mesh>
        </group>

        {/* --- DYNAMIC SCENERY --- */}
        <Scenery category={activeCategory} />

        {/* --- INTERACTIVE VOCABULARY GRAPHICS --- */}
        {filteredWords.map((word) => (
          <InteractiveModel
            key={word.id}
            word={word}
            isFocused={currentWord?.id === word.id}
            onSelect={handleSelectWord}
          />
        ))}

        {/* --- CAMERA INTERACTION CONTROL --- */}
        <OrbitControls
          makeDefault
          enablePan={false}
          enableZoom={true}
          minDistance={2.5}
          maxDistance={7}
          minPolarAngle={0.2}
          maxPolarAngle={Math.PI / 2 - 0.05} // prevent going underwater or ground level
        />
      </Canvas>
    </div>
  );
}
