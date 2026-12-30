# My Anesthesia Plan

A structured pre-op assessment and anesthetic plan (VPMIAME) that prints as a pocket-fold Day Sheet or a one-page Case Plan.

**Website:** https://evanveloz15.github.io/MyAnesthesiaPlanBuilder/

## Intended use

For anesthesia clinicians and supervised trainees, as an educational and case-preparation aid. It is not for patient use, is not part of the medical record, and does not replace clinical judgment, attending review or institutional policy. Verify every dose before administration.

**Review status:** doses and content checked against FDA labels and published references on Dec 30, 2026 (see Dose sources on the site). Review by an attending anesthesiologist and a pharmacist is pending. Resident-developed; not affiliated with or endorsed by any hospital, service or program.

## Privacy

- Runs entirely in the browser. A content security policy blocks the page from sending data anywhere.
- Detectable identifiers are removed before anything is saved, and patient details are erased 3 days after the case.
- GitHub, which hosts the site, logs visitor IP addresses for security.
- De-identified data only: age, sex and procedure. Do not enter names, dates of birth or record numbers.

## Reporting an error

Use Feedback on the site. It opens a short form and needs no account. Name the section and the source that supports the correction, and do not include patient information. GitHub issues also work, but they are public. See `source/FEEDBACK.md` for how reports are handled.

## Terms

Use is subject to the [Terms of Use and Privacy Notice](https://evanveloz15.github.io/MyAnesthesiaPlanBuilder/#terms). Provided as is, without warranty. All clinical decisions belong to the treating clinician.

Third-party software: jsPDF (MIT), Atkinson Hyperlegible (SIL OFL), DejaVu fonts (Bitstream Vera and Arev licenses).

## Files

- `index.html` is the complete website, built from `source/src` by `source/build.js`.
- `source/make.py` creates sheets from a data file instead of the form. Keep data files out of this repository.
- `source/tests` holds the automated checks.
