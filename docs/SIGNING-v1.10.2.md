# v1.10.2 signing and validation

On PixInsight 1.9.6 build 1723 for Windows, seeded and blind solves on independent unsolved image copies both recorded Gaia DR4/SP. PCC used Gaia DR4/PT. SPCC and SPFC completed with Gaia DR4/SP. MLDenoise v42 and MLStarExtraction v233 ran on an NVIDIA RTX 5060 Ti. The latter produced both 512 × 512 RGB workflow branches. All 39 regression suites and the workflow validator passed.

PixInsight CodeSign signed the release script, its advanced include, and the update manifest. Native verification accepted the extracted package script and manifest under the CCDASTRO identity. The four package files match the release source bytes.

Update archive SHA-1: $actual
