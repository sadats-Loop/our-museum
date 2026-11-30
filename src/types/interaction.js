/** The companion's behaviour states. Transitions are designed in Milestone 4. */
export const COMPANION_STATES = Object.freeze({
  IDLE: "Idle",
  FOLLOW: "Follow",
  CATCH_UP: "CatchUp",
  LOOK_AT_PHOTO: "LookAtPhoto",
  EXPLORE: "Explore",
  SIT: "Sit",
  WATCH_VIDEO: "WatchVideo",
  INTERACT: "Interact",
  HOLD_HANDS: "HoldHands",
  KISS: "Kiss",
  RECEIVE_FLOWER: "ReceiveFlower",
  PROPOSAL: "Proposal",
  RECOVER: "Recover",
});

export const INTERACTION_KINDS = Object.freeze({
  PHOTO: "photo",
  BENCH: "bench",
  VIDEO: "video",
  HOLD_HANDS: "holdHands",
  KISS: "kiss",
  FLOWER: "flower",
  PROPOSAL: "proposal",
});

// A point on the museum floor. `y` is up in Three.js, so the floor plane is x/z.
/** @typedef {{ x: number, z: number }} GroundPoint */
