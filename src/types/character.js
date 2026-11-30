export const CHARACTER_ROLES = Object.freeze({
  PLAYER: "player",
  COMPANION: "companion",
});

/** @typedef {"player" | "companion"} CharacterRole */

/**
 * @typedef {object} CharacterAppearance
 * @property {string} baseModelId  id of a base model in the asset manifest, so models can be swapped without touching code
 * @property {string} skinTone  hex colour applied to the skin material
 * @property {{ styleId: string, color: string }} hair
 * @property {{ topId: string, bottomId: string, shoesId: string }} outfit
 * @property {string[]} accessoryIds
 * @property {number} heightScale  multiplier on the model's natural height, kept within a small safe range
 * @property {Record<string, number>} morphs  morph-target weights (0 to 1); only for morphs the chosen model really has
 */

/**
 * @typedef {object} CharacterConfig
 * @property {CharacterRole} role
 * @property {string} name
 * @property {CharacterAppearance} appearance
 */
