---
id: "calc2-slides-02-integral-review-q07"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 02 Integral Review"
paper_slug: "calc2-slides-02-integral-review"
question_number: 7
question_label: "Example 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-02-integral-review-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/02-Integral Review.pdf (p. 30)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Find all values of $c$ that satisfy the Mean Value Theorem for Integrals for $f(x) = \frac{1}{(x+1)^2}$ on the interval $[0, 2]$.

## Hint

Compute the average value $\frac{1}{2-0}\int_0^2 f(x)\,dx$ first, then solve $f(c) = $ that value for $c$ in $[0, 2]$.

## Solution

With $u = x + 1$, $du = dx$, and bounds $u = 1$ to $u = 3$, the average value is

$$
\frac{1}{2 - 0}\int_0^2 \frac{1}{(x+1)^2}\,dx = \frac{1}{2}\int_1^3 \frac{1}{u^2}\,du = \frac{1}{2}\left[-u^{-1}\right]_1^3 = \frac{1}{2}\left(-\frac{1}{3} + 1\right) = \frac{1}{3}.
$$

To find $c$ we solve

$$
\frac{1}{3} = f(c) = \frac{1}{(c+1)^2},
$$

which gives $(c+1)^2 = 3$, that is $c^2 + 2c + 1 = 3$. By the quadratic formula,

$$
c = \frac{-2 \pm \sqrt{2^2 - 4(1)(-2)}}{2} = -1 \pm \sqrt{3}.
$$

Since $-1 - \sqrt{3} \approx -2.7321$ and $-1 + \sqrt{3} \approx 0.73205$, the only one of these two solutions in the interval $[0, 2]$ is $c = -1 + \sqrt{3}$, so this is the only value satisfying the theorem.
