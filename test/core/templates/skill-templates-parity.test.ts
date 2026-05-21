import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';

import {
  type SkillTemplate,
  getApplyChangeSkillTemplate,
  getArchiveChangeSkillTemplate,
  getBulkArchiveChangeSkillTemplate,
  getContinueChangeSkillTemplate,
  getExploreSkillTemplate,
  getFeedbackSkillTemplate,
  getFfChangeSkillTemplate,
  getNewChangeSkillTemplate,
  getOnboardSkillTemplate,
  getOpsxApplyCommandTemplate,
  getOpsxArchiveCommandTemplate,
  getOpsxBulkArchiveCommandTemplate,
  getOpsxContinueCommandTemplate,
  getOpsxExploreCommandTemplate,
  getOpsxFfCommandTemplate,
  getOpsxNewCommandTemplate,
  getOpsxOnboardCommandTemplate,
  getOpsxSyncCommandTemplate,
  getOpsxProposeCommandTemplate,
  getOpsxProposeSkillTemplate,
  getOpsxVerifyCommandTemplate,
  getSyncSpecsSkillTemplate,
  getVerifyChangeSkillTemplate,
} from '../../../src/core/templates/skill-templates.js';
import { generateSkillContent } from '../../../src/core/shared/skill-generation.js';

const EXPECTED_FUNCTION_HASHES: Record<string, string> = {
  getExploreSkillTemplate: 'd261ada9fffeebc9f18cf5c93f881fbdb1cf2ea67f43675bc37c3fd63b5adf58',
  getNewChangeSkillTemplate: '4d156368d61d55b4b6a7a092da08b73590ec5b63b3df0056e68ffb18038655da',
  getContinueChangeSkillTemplate: 'a553c0ee71659cc8ad2716b5ace9dcff133bba9d771da03f860c53141e1332ed',
  getApplyChangeSkillTemplate: '5062fb757b5ff795f671184f8937669a5aec44ba0e88e1bb755501a3f5119a8e',
  getFfChangeSkillTemplate: 'b3a01eb8caed2ba738a21afec8fdae91f2947ec3eee90ab3fcd880545c7f771b',
  getSyncSpecsSkillTemplate: '02f939af50dd87b206099040cf3dd81cbc8348195f7505d47fed8bfa37f6eb6a',
  getOnboardSkillTemplate: 'd3087230200d8ec3acbf3dece6e79b45a3108197a63c901c69ac41e88b3e5fea',
  getOpsxExploreCommandTemplate: '199f70e2572a1c8f12332971f99976dda3b2957df4d8c7d56dd4f841e0f5110b',
  getOpsxNewCommandTemplate: '22e30da0150f5e30caeba6db49a65ac91d93e65214ff0870be96e11792c9b220',
  getOpsxContinueCommandTemplate: '563a65fe5530a1fc2f30e3c09129313b05eb48e631952bed5e3f4a3773c85b0d',
  getOpsxApplyCommandTemplate: '66737664143449b157de0aaa1c6b2847f5450e55a4b0c64a6b794f22fa52873d',
  getOpsxFfCommandTemplate: 'f90f95071f50a2f292247fd4e04822589489b6730950a9fba79cb424cf2616e1',
  getArchiveChangeSkillTemplate: '479f307adcbc809fece09942fd74ca8a81dd601ca19605768b098a37b7a3f555',
  getBulkArchiveChangeSkillTemplate: 'a8d2fc56f8d51810947082d418b084818815cbef3c2bf3e1bddfe6a702b436e5',
  getOpsxSyncCommandTemplate: 'b7872a45d195b70fce5fcc46381d001f82ba9b2e50c4b8d915149fd2334209a5',
  getVerifyChangeSkillTemplate: '080c9ebc598c730e66312b5cb62eae36647342accf59bdc1e8ec16e15e49d3f0',
  getOpsxArchiveCommandTemplate: 'b055fa6be02c58f902d83c7448a15086547b0c5b81be9a9e97396ead0d2f21fd',
  getOpsxOnboardCommandTemplate: 'cdf14d6bb867067048d62a2a4d50c0e1ad68f2cbbf80c0f08c03837c7ed08334',
  getOpsxBulkArchiveCommandTemplate: '87c7d43e6269c3517650e648936655979472313fae8f38f15cd5c3095986126f',
  getOpsxVerifyCommandTemplate: '72200d7d8f444f7cab47b7536f4f458830d80dd04629220b677bc0345ad0ec92',
  getOpsxProposeSkillTemplate: '88a28cbf9bdae27aa3e625954d396e14ef4d5a7c80ba2400d39fb4e75837174d',
  getOpsxProposeCommandTemplate: '372f0b678d4a29d45305850b81f593a9d9e869f97c464f9f3a0a82b67ad6f8ec',
  getFeedbackSkillTemplate: 'a9813579ee19f6a39bea9a0580e880f909c955363d06fbd129d17ee57bd90e45',
};

const EXPECTED_GENERATED_SKILL_CONTENT_HASHES: Record<string, string> = {
  'spec-x-explore': '0def933267bc183ae03314247b3da2ad530acd48c1416beebc03933ed128362c',
  'spec-x-new-change': 'e4d9f9b61472a581b220578a64f0faea34b6ac9a323a91ab9dc6f8d6dabf3bf7',
  'spec-x-continue-change': '4f401382aa4b4b4e6c3bdeea22a12fd072a8598dfe347226e9552a2d8c1a4c07',
  'spec-x-apply-change': '4c8de40bf38e0dc1a8f5d59c6ef5c9798211ce79d0afd969d179b5939a7a44c5',
  'spec-x-ff-change': 'a08ba75e2e9d14cc3afa1b4dccb6adf6aaa464fc9218e10bdaf90581e5eebe47',
  'spec-x-sync-specs': '27c9442efc4ca9be45f28d03f6c0f5920f23ff33ee4d220178320112d5e782e7',
  'spec-x-archive-change': '100910f5b2b7e490bbf3c1917be41c55b0de40018f89c4d7d2a539cba86e1a60',
  'spec-x-bulk-archive-change': '639a1ad81cdda20b923ca70c0ef088508dba9fe2f4adbee375af22a2b04dc424',
  'spec-x-verify-change': '1ac5698695e33975cf783d70a9951505a24924057c961b4076e178652b5bd7c7',
  'spec-x-onboard': '0a7675e5b6141a2a23a462d5046f182f52d5a4c1fb5a9ffe8e91f506add6f064',
  'spec-x-propose': 'ad1dcec9fafa4484eef1057473275050ffd8341ca1317ca678062c22ae2b75e8',
};

function stableStringify(value: unknown): string {
  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(',')}]`;
  }

  if (value && typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>)
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([key, item]) => `${JSON.stringify(key)}:${stableStringify(item)}`);

    return `{${entries.join(',')}}`;
  }

  return JSON.stringify(value);
}

function hash(value: string): string {
  return createHash('sha256').update(value).digest('hex');
}

describe('skill templates split parity', () => {
  it('preserves all template function payloads exactly', () => {
    const functionFactories: Record<string, () => unknown> = {
      getExploreSkillTemplate,
      getNewChangeSkillTemplate,
      getContinueChangeSkillTemplate,
      getApplyChangeSkillTemplate,
      getFfChangeSkillTemplate,
      getSyncSpecsSkillTemplate,
      getOnboardSkillTemplate,
      getOpsxExploreCommandTemplate,
      getOpsxNewCommandTemplate,
      getOpsxContinueCommandTemplate,
      getOpsxApplyCommandTemplate,
      getOpsxFfCommandTemplate,
      getArchiveChangeSkillTemplate,
      getBulkArchiveChangeSkillTemplate,
      getOpsxSyncCommandTemplate,
      getVerifyChangeSkillTemplate,
      getOpsxArchiveCommandTemplate,
      getOpsxOnboardCommandTemplate,
      getOpsxBulkArchiveCommandTemplate,
      getOpsxVerifyCommandTemplate,
      getOpsxProposeSkillTemplate,
      getOpsxProposeCommandTemplate,
      getFeedbackSkillTemplate,
    };

    const actualHashes = Object.fromEntries(
      Object.entries(functionFactories).map(([name, fn]) => [name, hash(stableStringify(fn()))])
    );

    expect(actualHashes).toEqual(EXPECTED_FUNCTION_HASHES);
  });

  it('preserves generated skill file content exactly', () => {
    // Intentionally excludes getFeedbackSkillTemplate: skillFactories only models templates
    // deployed via generateSkillContent, while feedback is covered in function payload parity.
    const skillFactories: Array<[string, () => SkillTemplate]> = [
      ['spec-x-explore', getExploreSkillTemplate],
      ['spec-x-new-change', getNewChangeSkillTemplate],
      ['spec-x-continue-change', getContinueChangeSkillTemplate],
      ['spec-x-apply-change', getApplyChangeSkillTemplate],
      ['spec-x-ff-change', getFfChangeSkillTemplate],
      ['spec-x-sync-specs', getSyncSpecsSkillTemplate],
      ['spec-x-archive-change', getArchiveChangeSkillTemplate],
      ['spec-x-bulk-archive-change', getBulkArchiveChangeSkillTemplate],
      ['spec-x-verify-change', getVerifyChangeSkillTemplate],
      ['spec-x-onboard', getOnboardSkillTemplate],
      ['spec-x-propose', getOpsxProposeSkillTemplate],
    ];

    const actualHashes = Object.fromEntries(
      skillFactories.map(([dirName, createTemplate]) => [
        dirName,
        hash(generateSkillContent(createTemplate(), 'PARITY-BASELINE')),
      ])
    );

    expect(actualHashes).toEqual(EXPECTED_GENERATED_SKILL_CONTENT_HASHES);
  });

  it('guards unsupported workspace workflows from repo-local fallback edits', () => {
    const guardedSkills: Array<[string, () => SkillTemplate, string]> = [
      ['spec-x-apply-change', getApplyChangeSkillTemplate, 'full workspace apply is not supported'],
      ['spec-x-sync-specs', getSyncSpecsSkillTemplate, 'workspace spec sync is not supported'],
      ['spec-x-archive-change', getArchiveChangeSkillTemplate, 'workspace archive is not supported'],
      ['spec-x-bulk-archive-change', getBulkArchiveChangeSkillTemplate, 'workspace bulk archive is not supported'],
      ['spec-x-verify-change', getVerifyChangeSkillTemplate, 'full workspace implementation verification is not supported'],
    ];

    for (const [dirName, createTemplate, guardText] of guardedSkills) {
      const content = generateSkillContent(createTemplate(), 'PARITY-BASELINE');

      expect(content, dirName).toContain('actionContext.mode: "workspace-planning"');
      expect(content, dirName).toContain(guardText);
      expect(content, dirName).not.toContain('spec-x/changes/<name>');
      expect(content, dirName).not.toContain('mv spec-x/changes');
    }
  });
});
