---
id: "calc2-slides-02-integral-review-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 02 Integral Review"
paper_slug: "calc2-slides-02-integral-review"
question_number: 2
question_label: "Example 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-02-integral-review-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/02-Integral Review.pdf (pp. 13-15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Evaluate

$$
\int_{-1}^{3} (2x^2 - 8)\,dx.
$$

## Hint

Use a regular partition of $[-1, 3]$ with right endpoints and let $n \to \infty$, applying $\sum_{i=1}^n 1 = n$, $\sum_{i=1}^n i = \frac{n(n+1)}{2}$, and $\sum_{i=1}^n i^2 = \frac{n(n+1)(2n+1)}{6}$.

## Solution

With $\Delta x = \frac{4}{n}$ and $x_i = -1 + i\,\Delta x = -1 + \frac{4i}{n}$,

$$
f(x_i) = 2x_i^2 - 8 = 2\left(-1 + \frac{4i}{n}\right)^2 - 8 = -6 - \frac{16i}{n} + \frac{32i^2}{n^2}.
$$

Consequently,

$$
\begin{aligned}
\sum_{i=1}^{n} f(x_i)\,\Delta x
&= \sum_{i=1}^{n}\left(-6 - \frac{16i}{n} + \frac{32i^2}{n^2}\right)\frac{4}{n} \\
&= -\frac{24}{n}\sum_{i=1}^{n} 1 - \frac{64}{n^2}\sum_{i=1}^{n} i + \frac{128}{n^3}\sum_{i=1}^{n} i^2 \\
&= -\frac{24}{n}(n) - \frac{64}{n^2}\cdot\frac{n(n+1)}{2} + \frac{128}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} \\
&= -24 - 32\left(1 + \frac{1}{n}\right) + \frac{128}{6}\left(2 + \frac{3}{n} + \frac{1}{n^2}\right).
\end{aligned}
$$

Letting $n \to \infty$,

$$
\int_{-1}^{3} (2x^2 - 8)\,dx = \lim_{n\to\infty}\left[-24 - 32\left(1 + \frac{1}{n}\right) + \frac{128}{6}\left(2 + \frac{3}{n} + \frac{1}{n^2}\right)\right] = -24 - 32 + \frac{128}{3} = -\frac{40}{3}.
$$

The answer is negative, which is not surprising since the region below the $x$-axis is larger than the region above it.
