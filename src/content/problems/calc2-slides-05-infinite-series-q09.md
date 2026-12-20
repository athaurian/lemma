---
id: "calc2-slides-05-infinite-series-q09"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series"
paper_slug: "calc2-slides-05-infinite-series"
question_number: 9
question_label: "Example 2 (Section 9.3)"
points: null
language: "en"
topics:
  - "sequences-and-series"
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/3. Barisan & Deret Tak Hingga/05-Infinite Series.pdf (pp. 25-26)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

($p$-Series Test) The series

$$\sum_{k=1}^\infty \frac{1}{k^p} = 1 + \frac{1}{2^p} + \frac{1}{3^p} + \frac{1}{4^p} + \cdots$$

where $p$ is a constant, is called a $p$-series. Show each of the following:

(a) The $p$-series converges if $p > 1$.

(b) The $p$-series diverges if $p \le 1$.

## Hint

Use the Integral Test with $f(x) = 1/x^p$ on $[1,\infty)$ and split the computation into the cases $p \neq 1$ and $p = 1$.

## Solution

For $p > 0$, the function $f(x) = x^{-p}$ is continuous, positive, and nonincreasing on $[1,\infty)$, so the Integral Test applies and the series converges exactly when $\int_1^\infty x^{-p}\,dx$ converges.

For $t > 1$,

$$\int_1^t x^{-p}\,dx = \left[ \frac{x^{1-p}}{1-p} \right]_1^t = \frac{t^{1-p}-1}{1-p} \quad (p \neq 1), \qquad \int_1^t \frac{dx}{x} = \ln t \quad (p = 1).$$

(a) If $p > 1$, then $1-p < 0$ and $t^{1-p} = t^{-(p-1)} \to 0$. The improper integral equals $\frac{1}{p-1}$, which is finite, so the $p$-series converges.

(b) If $0 < p < 1$, then $1-p > 0$ and $t^{1-p}\to\infty$, so the integral diverges. If $p = 1$, the integral $\ln t$ also diverges as $t\to\infty$. In both cases the $p$-series diverges.

Finally, if $p \le 0$, then $1/k^p \ge 1$ does not converge to $0$, so the series diverges by the $n$th-Term Test. This covers every case: the $p$-series converges exactly when $p > 1$.
