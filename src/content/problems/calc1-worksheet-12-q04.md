---
id: "calc1-worksheet-12-q04"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 12 Kalkulus 1 (MVT & Aplikasi Integral)"
paper_slug: "calc1-worksheet-12"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-12-q04.py"
source_files:
  - "calc_01/worksheets/worksheet_12_reg.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

4. Hitung luas daerah yang dibatasi oleh fungsi by $y = xe^{-x^2}$, $y = x + 1$, $x = 2$, dan sumbu y.

## Hint

On $[0,2]$ the line $y = x+1$ lies above $y = xe^{-x^2}$. Set up $\int_0^2 \left[(x+1) - xe^{-x^2}\right]dx$ and substitute $u = -x^2$ for the exponential term.

## Solution

For $x \ge 0$ we have $xe^{-x^2} \le x \le x+1$, so the line is the upper boundary and

$$A = \int_0^2 \left[(x+1) - xe^{-x^2}\right]dx.$$

With $u = -x^2$, $du = -2x\,dx$, the exponential term gives $\displaystyle\int xe^{-x^2}dx = -\frac{e^{-x^2}}{2}$, hence

$$A = \left[\frac{x^2}{2} + x + \frac{e^{-x^2}}{2}\right]_0^2 = \left(2 + 2 + \frac{e^{-4}}{2}\right) - \left(0 + 0 + \frac12\right) = \boxed{\frac{7}{2} + \frac{e^{-4}}{2}} \approx 3.509.$$
