import { InteractiveScenario } from '../types/textbook';
import { TextbookImageKey } from './assets';
import { SCENARIOS_PART_1 } from './scenariosPart1';
import { SCENARIOS_PART_2 } from './scenariosPart2';
import { SCENARIOS_PART_3 } from './scenariosPart3';

/**
 * Bản đồ gắn trực tiếp ảnh đã kiểm duyệt (riêng + trùng khớp hoàn toàn bối cảnh)
 * cho các tình huống Phần I chưa có figureId.
 */
const SCENARIO_DIRECT_IMAGE_MAP: Partial<Record<string, TextbookImageKey>> = {
  'sc-006': 'scBusCurbClean',
  'sc-008': 'seqSchoolMarket',
  'sc-031': 'scGreenLightGridlock',
  'sc-032': 'seqTrafficLightStopExt',
  'sc-038': 'figIntersection',
  'sc-040': 'scRailwayExtClean',
  'sc-041': 'scStraightLaneArrow',
  'sc-042': 'scTrafficPoliceStopArm',
  'sc-043': 'seqPedestrianCrosswalk',
  'sc-046': 'seqRoundaboutMultilane',
  'sc-047': 'seqRoundaboutMultilane',
  'sc-053': 'seqMotorbikeSandwich',
  'sc-064': 'seqOvertakeTwoWay',
  'sc-067': 'scNarrowBridgeNoPass',
  'sc-070': 'scRoadTunnelNoPass',
  'sc-071': 'scYellowLineRightLane',
  'sc-077': 'seqNarrowOncomingYield',
  'sc-082': 'figNarrowAlley',
  'sc-088': 'seqUTurnThreePoint',
  'sc-089': 'scWaitNarrowCulvert',
  'sc-092': 'seqMountainHairpin',
  'sc-094': 'hzBrakeFadeSmoke',
  'sc-098': 'seqMountainHairpin',
  'sc-099': 'hzEngineOverheatSteam',
  'sc-105': 'scCurbWheelChock',
  'sc-107': 'seqNightGlare',
  'sc-108': 'seqNightLowbeamRoad',
  'sc-110': 'seqNightLowbeamRoad',
  'sc-112': 'seqNightLowbeamRoad',
  'sc-116': 'scUnlitTruckNight',
  'sc-117': 'hzNightRestStopBreak',
  'sc-121': 'scRainFoggyWindshield',
  'sc-122': 'seqFloodedRoadKnee',
  'sc-123': 'hzSkidWetRoad',
  'sc-124': 'hzSkidWetRoad',
  'sc-125': 'seqFloodedRoadKnee',
  'sc-126': 'seqFloodedRoadKnee',
  'sc-128': 'seqWetBrakingRain',
  'sc-129': 'hzThickFogPass',
  'sc-130': 'scRiceStrawSmokeRoad',
  'sc-131': 'scDeepPuddlePothole',
  'sc-133': 'scRainFoggyWindshield',
  'sc-136': 'hzFlatTireHighway',
  'sc-139': 'hzBrakeFadeSmoke',
  'sc-140': 'shifter',
  'sc-141': 'hzDashboardRedWarnings',
  'sc-142': 'hzEngineOverheatSteam',
  'sc-143': 'seqEmergencyPullover',
  'sc-149': 'hzDashboardRedWarnings',
};

const RAW_SCENARIOS: InteractiveScenario[] = [
  ...SCENARIOS_PART_1,
  ...SCENARIOS_PART_2,
  ...SCENARIOS_PART_3,
];

export const INTERACTIVE_SCENARIOS_150: InteractiveScenario[] = RAW_SCENARIOS.map((sc) => {
  const mappedKey = SCENARIO_DIRECT_IMAGE_MAP[sc.id];
  if (!mappedKey || sc.imageKey) return sc;
  return { ...sc, imageKey: mappedKey };
});
