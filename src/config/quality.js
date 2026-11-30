/**
 * Starting values, tuned on real devices in Milestone 8.
 * Everything that costs GPU time is controlled from here so weaker devices can opt out.
 * @type {Record<import("@/types/museum").QualityId, import("@/types/museum").QualityProfile>}
 */
export const QUALITY_PROFILES = {
  high: {
    label: "High",
    dpr: [1, 2],
    shadows: true,
    shadowMapSize: 2048,
    postProcessing: true,
    maxPhotoTextureSize: 2048,
    maxDynamicLights: 8,
  },
  balanced: {
    label: "Balanced",
    dpr: [1, 1.5],
    shadows: true,
    shadowMapSize: 1024,
    postProcessing: true,
    maxPhotoTextureSize: 1536,
    maxDynamicLights: 5,
  },
  performance: {
    label: "Performance",
    dpr: [0.75, 1],
    shadows: false,
    shadowMapSize: 512,
    postProcessing: false,
    maxPhotoTextureSize: 1024,
    maxDynamicLights: 3,
  },
};
