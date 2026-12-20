---
id: "calc2-slides-02-integral-review-q05"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 02 Integral Review"
paper_slug: "calc2-slides-02-integral-review"
question_number: 5
question_label: "Example 12"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-02-integral-review-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/02-Integral Review.pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Evaluate

$$
\int_0^1 \frac{x+1}{(x^2+2x+6)^2}\,dx.
$$

## Hint

Substitute $u = x^2 + 2x + 6$. Then $du = 2(x+1)\,dx$, and the bounds change from $x = 0, 1$ to $u = 6, 9$.

## Solution

Let $u = x^2 + 2x + 6$, so $du = (2x + 2)\,dx = 2(x + 1)\,dx$. When $x = 0$, $u = 6$, and when $x = 1$, $u = 9$. Thus

$$
\begin{aligned}
\int_0^1 \frac{x+1}{(x^2+2x+6)^2}\,dx
&= \frac{1}{2}\int_0^1 \frac{2(x+1)}{(x^2+2x+6)^2}\,dx \\
&= \frac{1}{2}\int_6^9 u^{-2}\,du \\
&= \left[-\frac{1}{2}\cdot\frac{1}{u}\right]_6^9 \\
&= -\frac{1}{18} - \left(-\frac{1}{12}\right) = \frac{1}{36}.
\end{aligned}
$$
