---
id: "calc1-notes-varberg-calculus-c0318-q031"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)"
paper_slug: "varberg-calculus-5-6"
question_number: 31
question_label: "27"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q031.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 323)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: true
diagram_fallback: false
has_illegible: false
audit_notes:
  - "Figure 6 was rebuilt from the PDF vector drawing commands: 9 offsets at 10-ft intervals, dimension 10 ft."
references:
  - kind: figure
    label: Figure 6
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 323

---

## Problem

27. Use the Trapezoidal Rule to approximate the area of the lakeside lot shown in Figure 6. Dimensions are in feet.

![Lakeside lot: perpendicular offsets from a straight baseline to the lake shore, in feet](/diagrams/calc1-notes-varberg-calculus-c0318-q031-fig1.svg)

## Hint

The offsets are given at equal 10-foot intervals along the baseline; apply the Trapezoidal Rule with those offsets as ordinates.

## Solution

The lot is a strip between a straight baseline and the lake shore, with offsets

$$75,\ 71,\ 60,\ 45,\ 45,\ 52,\ 57,\ 60,\ 59$$

at intervals of $h = 10$ ft (nine offsets, eight subintervals). The Trapezoidal Rule gives

$$A \approx 10\left[\frac{75+59}{2} + 71+60+45+45+52+57+60\right] = 10\left[67 + 390\right] = 4570.$$

The area of the lot is approximately $\boxed{4570}$ square feet.
