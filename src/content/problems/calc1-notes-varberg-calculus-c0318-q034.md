---
id: "calc1-notes-varberg-calculus-c0318-q034"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)"
paper_slug: "varberg-calculus-5-6"
question_number: 34
question_label: "30"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q034.py"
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

30. On her way to work, Teri noted her speed every 3 minutes. The results are shown in the table below. How far did she drive?

| Time (minutes) | 0 | 3 | 6 | 9 | 12 | 15 | 18 | 21 | 24 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Speed (mi/h) | 0 | 31 | 54 | 53 | 52 | 35 | 31 | 28 | 0 |

## Hint

Distance is the integral of speed over time; the data are equally spaced, so use the Trapezoidal Rule (3 minutes is 0.05 hour).

## Solution

With $\Delta t = 3$ min $= 0.05$ h and speeds $0, 31, 54, 53, 52, 35, 31, 28, 0$ mi/h,

$$d \approx 0.05\left[\frac{0+0}{2} + 31+54+53+52+35+31+28\right] = 0.05(284) = \boxed{14.2}.$$

Teri drove about $14.2$ miles.
