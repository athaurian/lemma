---
id: "calc1-worksheet-12-q06"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 12 Kalkulus 1 (MVT & Aplikasi Integral)"
paper_slug: "calc1-worksheet-12"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "integral-applications"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-12-q06.py"
source_files:
  - "calc_01/worksheets/worksheet_12_reg.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

6. Hitung luas daerah yang diberikan sebagai berikut.

a. Daerah dibatasi oleh $x = |y|$ dan $2x = -y^2 + 2$

b. Daerah yang dibatasi oleh $y = \sqrt{x}$, $y = 1$, dan $y = 6 - x$

c. Daerah yang dibatasi oleh $y = e^x$, $y = e^{2x-1}$, dan sumbu y (di kuadran pertama)

## Hint

For (a) integrate with respect to $y$, since both boundaries are given as $x$ in terms of $y$. For (b) find the three pairwise intersections and split the interval where the upper boundary changes. For (c) the curves meet where $e^x = e^{2x-1}$.

## Solution

**a.** Write the second curve as $x = 1 - \dfrac{y^2}{2}$. It meets $x = |y|$ when $|y| = 1 - \dfrac{y^2}{2}$. For $y \ge 0$, $y = 1 - \dfrac{y^2}{2}$ gives $y = -1+\sqrt3$. By symmetry of both curves about the $x$-axis the region runs from $y = -\left(\sqrt3-1\right)$ to $y = \sqrt3-1$, with the parabola on the right, hence

$$A = 2\int_0^{\sqrt3-1}\left[\left(1-\frac{y^2}{2}\right) - y\right]dy = 2\left[y - \frac{y^3}{6} - \frac{y^2}{2}\right]_0^{\sqrt3-1}.$$

With $a = \sqrt3-1$ and $a^2 = 4-2\sqrt3$, $a^3 = 6\sqrt3-10$, this evaluates to

$$A = 2a - \frac{a^3}{3} - a^2 = \boxed{2\sqrt3 - \frac{8}{3}} \approx 0.797.$$

**b.** The curves meet pairwise at $y = \sqrt x \cap y = 1$ at $(1,1)$, at $y = \sqrt x \cap y = 6-x$ at $(4,2)$, and at $y = 1 \cap y = 6-x$ at $(5,1)$. The region lies above $y = 1$ and below the lower of the two upper curves, so split at $x = 4$:

$$A = \int_1^4 \left(\sqrt x - 1\right)dx + \int_4^5 \left[(6-x) - 1\right]dx = \left[\frac{2}{3}x^{3/2} - x\right]_1^4 + \left[5x - \frac{x^2}{2}\right]_4^5$$

$$= \left(\frac{16}{3} - 4 - \frac{2}{3} + 1\right) + \left(25 - \frac{25}{2} - 20 + 8\right) = \frac{5}{3} + \frac{1}{2} = \boxed{\frac{13}{6}} \approx 2.167.$$

**c.** In the first quadrant the region is bounded on the left by the $y$-axis and by the two curves, which meet where $e^x = e^{2x-1}$, that is $x = 2x-1$, so $x = 1$. On $[0,1]$ we have $e^x \ge e^{2x-1}$, hence

$$A = \int_0^1 \left(e^x - e^{2x-1}\right)dx = \left[e^x - \frac{e^{2x-1}}{2}\right]_0^1 = \left(e - \frac{e}{2}\right) - \left(1 - \frac{1}{2e}\right) = \frac{e}{2} - 1 + \frac{1}{2e} = \boxed{\cosh(1) - 1} \approx 0.543.$$
