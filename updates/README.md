# PixInsight Update Repository

**v1.10.1 script and update manifest are signed.** See [the signing and package record](../docs/SIGNING-v1.10.1.md).

Current signed update: **v1.10.1** (PI 1.9.4–1.9.6). Adds optional build-1718 native master measurements, target lookup, preview-region solving, filter-curve editing and annotation-copy review. Retains expanded advisory master-quality measurements, an overall heuristic score and scrollable details. Retains color-camera SPFC setup with Sony sensor-response presets and no gray-response requirement for RGB masters. Retains per-master advisory data-integrity scores in Validate/Run and enabled reports. Stellar widths and shapes, noise, stellar contrast, field consistency and background variation are sampled; scores remain provisional and do not guarantee final quality. No new processing blocks. Retains fixes for preview acceptance across Curves, HDR, LRGB, luminance blends, finishing and recombination; outdated previews return to review instead of stopping the workflow. Retains MultiscaleTGVDenoise choices, MGC automatic scale factors/edge correction/reference-mosaic fallback, explicit blind-solver modes, and WebP/JPEG XL sharing exports. Retains BlurlessAI without a process icon. Live BlurlessAI processing remains unverified. Native PI 1.9.6 image-processing validation remains pending. External SyQon and GraXpert processing adapters have been removed. If saved settings reference removed tools, use Reset Defaults and choose supported PixInsight tools before running.

Add this URL in **Resources > Updates > Manage Repositories**:

```text
https://raw.githubusercontent.com/CCDASTRO/PixInsight-Workflow-Manager/main/updates/
```

Then run **Resources > Updates > Check for Updates**, install the CCDASTRO
package, exit PixInsight to apply it, and restart. The script appears under
**Script > CCDASTRO > Workflow Manager**.

If the `CCDASTRO` menu is missing after first installation, open **Script >
Feature Scripts**, click **Add**, and select PixInsight's installed `src/scripts`
directory to force registration of newly installed script folders.

## Sign and publish the secure ImageSolver update

1. Verify the first PixInsight 1.9.6 build that ships `include/pjsr/astrometry/ImageSolverEngine.js`. Read its build number in **Help → About PixInsight** and run `./packaging/prepare-codesign.ps1` against that installation.
2. Use CodeSign from the verified build to sign `pixinsight/CCDASTROWorkflowManager.js`. Save the new signature beside the script as `CCDASTROWorkflowManager.xsgn` and verify the script in PixInsight.
3. Run `./packaging/build-pixinsight-package.ps1 -MinimumPixInsightBuild <verified-build>`. The builder emits the ZIP and an unsigned `updates.xri` with the range `1.9.6.<verified-build>:1.9.99`. It validates the source version, permitted ZIP paths, archive SHA-1, and manifest fields.
4. Sign the generated `updates.xri` with PixInsight CodeSign. Verify the repository signature and update installation on the verified minimum build. Publish the script signature, ZIP, and signed manifest together.

The package contains the workflow script, its signature, and the two CCDASTRO engines. The ImageSolver engine ships with PixInsight as a separately signed astrometry library.
