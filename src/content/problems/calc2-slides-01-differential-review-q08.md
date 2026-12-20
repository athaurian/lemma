---
id: "calc2-slides-01-differential-review-q08"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 01 Differential Review"
paper_slug: "calc2-slides-01-differential-review"
question_number: 8
question_label: "Example 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-01-differential-review-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/01-Differential Review.pdf (p. 36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

If $y = 2x^{5/3} + \sqrt{x^{2} + 1}$, find $D_x y$.

## Hint

Differentiate term by term: the power rule with exponent $\frac{5}{3}$, and the chain rule on the square root.

## Solution

$$
\begin{aligned}
D_x y
&= 2 D_x x^{5/3} + D_x (x^{2} + 1)^{1/2} \\
&= 2 \cdot \frac{5}{3} x^{5/3 - 1} + \frac{1}{2}(x^{2} + 1)^{1/2 - 1} \cdot (2x) \\
&= \frac{10}{3} x^{2/3} + \frac{x}{\sqrt{x^{2} + 1}}.
\end{aligned}
$$
