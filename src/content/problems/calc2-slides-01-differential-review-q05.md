---
id: "calc2-slides-01-differential-review-q05"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 01 Differential Review"
paper_slug: "calc2-slides-01-differential-review"
question_number: 5
question_label: "Example 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-01-differential-review-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/01-Differential Review.pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

If $y = \sin 2x$, find $\frac{dy}{dx}$.

## Hint

The last operation is taking the sine of $2x$, so treat $y = \sin u$ with $u = 2x$ and use the chain rule.

## Solution

With $y = \sin u$ and $u = 2x$,

$$\frac{dy}{dx} = (\cos 2x)\left(\frac{d}{dx} 2x\right) = 2\cos 2x.$$
