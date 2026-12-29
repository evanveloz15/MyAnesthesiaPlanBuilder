# My Anesthesia Plan Builder

A structured pre-op assessment and anesthetic plan (VPMIAME) that prints as a pocket-fold Day Sheet or a one-page Case Plan.

**Website:** https://evanveloz15.github.io/MyAnesthesiaPlanBuilder/

## Intended use

For anesthesia clinicians and supervised trainees, as an educational and case-preparation aid. It is not for patient use, is not part of the medical record, and does not replace clinical judgment, attending review or institutional policy. Verify every dose before administration.

**Review status:** content reviewed against published references on Dec 28, 2026. Attending anesthesiologist review is pending. Resident-developed; not affiliated with or endorsed by any hospital, service or program.

## Privacy

- Runs entirely in the browser. Nothing entered is transmitted.
- De-identified data only: age, sex and procedure. Do not enter names, dates of birth or record numbers.

## Reporting an error

Open an issue and name the section and the source that supports the correction. Issues are public: do not include patient information.

## Files

- `index.html` is the complete website, built from `source/src` by `source/build.js`.
- `source/make.py` creates sheets from a data file instead of the form. Keep data files out of this repository.
- `source/tests` holds the automated checks.
