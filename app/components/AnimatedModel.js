"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { useGLTF, useAnimations } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

export function AnimatedModel({
    url,
    anchorObjectName,
    verticalOffset = 0,
    ...props
}) {
    const group = useRef(null);
    const centeredScene = useRef(null);
    const anchorOffset = useRef(new THREE.Vector3());
    const initialRootPosition = useRef(new THREE.Vector3());
    const { scene, animations } = useGLTF(url);
    const { actions, names } = useAnimations(animations, group);

    useLayoutEffect(() => {
        scene.position.set(0, 0, 0);
        scene.updateMatrixWorld(true);

        const anchorObject = anchorObjectName
            ? scene.getObjectByName(anchorObjectName)
            : scene;
        const rootObject = scene.getObjectByName("Root");
        const box = anchorObject
            ? new THREE.Box3().setFromObject(anchorObject)
            : new THREE.Box3();
        const modelBox = new THREE.Box3().setFromObject(scene);

        if (rootObject) {
            initialRootPosition.current.copy(rootObject.position);
        }

        if (!box.isEmpty()) {
            const center = new THREE.Vector3();
            box.getCenter(center);

            const modelCenter = new THREE.Vector3();
            modelBox.getCenter(modelCenter);

            anchorOffset.current.set(
                -center.x,
                -modelCenter.y,
                -center.z
            );
        }
    }, [anchorObjectName, scene, verticalOffset]);

    useFrame(() => {
        if (centeredScene.current) {
            const rootObject = scene.getObjectByName("Root");
            const rootOffset = rootObject
                ? rootObject.position.clone().sub(initialRootPosition.current)
                : new THREE.Vector3();

            centeredScene.current.position
                .copy(anchorOffset.current)
                .sub(rootOffset);
        }
    });

    useEffect(() => {
        console.log("Available animations:", names);

        const firstClip = names[0];
        if (firstClip && actions[firstClip]) {
            actions[firstClip].reset().play();
        }

        return () => {
            if (firstClip && actions[firstClip]) {
                actions[firstClip].stop();
            }
        };
    }, [actions, names]);

    return (
        <group
            ref={group}
            position={[0, verticalOffset, 0]}
            {...props}
        >
            <group ref={centeredScene}>
                <primitive object={scene} />
            </group>
        </group>
    );
}