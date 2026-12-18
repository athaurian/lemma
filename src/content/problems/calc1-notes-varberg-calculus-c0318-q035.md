---
id: "calc1-notes-varberg-calculus-c0318-q035"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)"
paper_slug: "varberg-calculus-5-6"
question_number: 35
question_label: "31"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q035.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 323)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

31. Every 12 minutes between 4:00 P.M. and 6:00 P.M., the rate (in gallons per minute) at which water flowed out of a town's water tank was measured. The results are shown in the table below. How much water was used in this 2-hour span?

| Time | 4:00 | 4:12 | 4:24 | 4:36 | 4:48 | 5:00 |
| --- | --- | --- | --- | --- | --- | --- |
| Flow (gal/min) | 65 | 71 | 68 | 78 | 105 | 111 |
| Time | 5:12 | 5:24 | 5:36 | 5:48 | 6:00 | |
| Flow (gal/min) | 108 | 144 | 160 | 152 | 148 | |

## Hint

Water used is the integral of the flow rate over time; the readings are equally spaced 12 minutes apart, so use the Trapezoidal Rule.

## Solution

With $\Delta t = 12$ min and flows $65, 71, 68, 78, 105, 111, 108, 144, 160, 152, 148$ gal/min,

$$W \approx 12\left[\frac{65+148}{2} + 71+68+78+105+111+108+144+160+152\right] = 12(1103.5) = 13{,}242.$$

About $\boxed{13{,}242}$ gallons of water were used.
