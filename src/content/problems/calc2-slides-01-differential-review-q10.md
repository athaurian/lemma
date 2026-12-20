---
id: "calc2-slides-01-differential-review-q10"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 01 Differential Review"
paper_slug: "calc2-slides-01-differential-review"
question_number: 10
question_label: "Example 1"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-01-differential-review-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/01-Differential Review.pdf (p. 46)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Find $dy$ if

(a) $y = x^{3} - 3x + 1$

(b) $y = \sqrt{x^{2} + 3x}$

(c) $y = \sin(x^{4} - 3x^{2} + 11)$

## Hint

Once you know how to differentiate, you know how to find a differential: compute $f'(x)$ and multiply by $dx$, that is $dy = f'(x)\,dx$.

## Solution

(a)

$$dy = (3x^{2} - 3)\,dx.$$

(b)

$$dy = \frac{1}{2}(x^{2} + 3x)^{-1/2}(2x + 3)\,dx = \frac{2x + 3}{2\sqrt{x^{2} + 3x}}\,dx.$$

(c)

$$dy = \cos(x^{4} - 3x^{2} + 11) \cdot (4x^{3} - 6x)\,dx.$$
