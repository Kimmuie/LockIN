import type { IndicatorDefinition } from "./types";

export const cursorFollower: IndicatorDefinition = {
  id: "cursor-follower",
  name: "Cursor Follower",
  category: "cursor",
  description: "Simulates micro-mass inertia tethered to standard pointer movements to prevent disorientation.",
  price: 0,
  implemented: true,
  difficultyCaption: "Chase Aggression",
  settings: [
    { key: "followerSpeed", label: "Follower Speed", min: 50, max: 600, step: 25, unit: "px/s" },
    { key: "collisionRadius", label: "Collision Radius", min: 8, max: 60, step: 2, unit: "px" },
  ],
  presets: {
    easy: { followerSpeed: 150, collisionRadius: 16 },
    medium: { followerSpeed: 250, collisionRadius: 24 },
    hard: { followerSpeed: 400, collisionRadius: 34 },
  },
};
