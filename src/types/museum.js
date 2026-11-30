// Shared data shapes for the museum, written as JSDoc so VS Code can autocomplete them without TypeScript.
// Use a shape in another file like this:
//   /** @type {import("@/types/museum").MuseumProject} */

/** Which screen of the experience is showing. One page, one 3D canvas, a phase switch. */
export const PHASES = Object.freeze({
  OPENING: "opening",
  CUSTOMIZE: "customize",
  MUSEUM: "museum",
});

/** @typedef {"opening" | "customize" | "museum"} Phase */
/** @typedef {"high" | "balanced" | "performance"} QualityId */

/**
 * @typedef {object} QualityProfile
 * @property {string} label
 * @property {[number, number]} dpr  [min, max] device pixel ratio the canvas may render at
 * @property {boolean} shadows
 * @property {number} shadowMapSize
 * @property {boolean} postProcessing
 * @property {number} maxPhotoTextureSize  longest side, in pixels, that uploaded photos are resized to
 * @property {number} maxDynamicLights
 */

/**
 * @typedef {object} Dedication
 * @property {string} partnerName
 * @property {string} yourName
 * @property {string} message
 * @property {string} signature
 */

/**
 * A photo's metadata. The image itself lives in IndexedDB under `mediaKey`.
 * @typedef {object} PhotoRecord
 * @property {string} id
 * @property {number} order  position in the museum; 0 is the centrepiece
 * @property {number} width
 * @property {number} height
 * @property {string} mediaKey
 */

/**
 * Pointer to a large file (video or song) stored in IndexedDB.
 * @typedef {object} MediaRef
 * @property {string} key
 * @property {string} fileName
 * @property {string} mimeType
 */

/**
 * Everything the visitor can personalise: the data that persists between visits.
 * @typedef {object} MuseumProject
 * @property {string} title
 * @property {Dedication} dedication
 * @property {PhotoRecord[]} photos
 * @property {MediaRef | null} video
 * @property {MediaRef | null} music
 * @property {{ player: import("./character").CharacterConfig, companion: import("./character").CharacterConfig }} characters
 * @property {string} finalQuestion
 * @property {string} successMessage
 */
