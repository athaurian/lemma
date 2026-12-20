---
id: "calc2-slides-01-differential-review-q11"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 01 Differential Review"
paper_slug: "calc2-slides-01-differential-review"
question_number: 11
question_label: "Example 2"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-01-differential-review-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/01-Differential Review.pdf (pp. 49-50)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Suppose you need good approximations to $\sqrt{4.6}$ and $\sqrt{8.2}$, but your calculator has died. What might you do?

## Hint

Use the differential of $y = \sqrt{x}$ near a value whose square root you know: $x = 4$ for $\sqrt{4.6}$ and $x = 9$ for $\sqrt{8.2}$. Recall $f(x + \Delta x) \approx f(x) + dy$ with $dy = f'(x)\,\Delta x$.

## Solution

For $f(x) = \sqrt{x}$,

$$dy = \frac{1}{2}x^{-1/2}\,dx = \frac{1}{2\sqrt{x}}\,dx.$$

**Approximating $\sqrt{4.6}$.** At $x = 4$ and $dx = 0.6$,

$$
dy = \frac{1}{2\sqrt{4}}(0.6) = \frac{0.6}{4} = 0.15,
\quad\text{so}\quad
\sqrt{4.6} \approx \sqrt{4} + dy = 2 + 0.15 = 2.15.
$$

**Approximating $\sqrt{8.2}$.** At $x = 9$ and $dx = -0.8$,

$$
dy = \frac{1}{2\sqrt{9}}(-0.8) = \frac{-0.8}{6} \approx -0.133,
\quad\text{so}\quad
\sqrt{8.2} \approx \sqrt{9} + dy \approx 3 - 0.133 = 2.867.
$$

Both $dx$ and $dy$ were negative in the second case. Compare with the true values: $\sqrt{4.6} \approx 2.1448$ and $\sqrt{8.2} \approx 2.8636$.
