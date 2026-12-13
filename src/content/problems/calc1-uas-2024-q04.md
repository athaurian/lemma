---
id: "calc1-uas-2024-q04"
course: "calc1"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2024/2025)"
paper_slug: "calc1-uas-2024"
question_number: 4
question_label: "4"
points: 15
language: "id"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2024-q04.py"
source_files:
  - "calc_01/exams/uas-2024/uas_2024_soal.pdf (p. 7)"
rubric_files: []
has_diagram: true
---

## Problem

Daerah $D$ (perhatikan gambar berikut) terletak di dalam interval $0 \le x \le 1$, dibatasi oleh kurva $y = 8xe^{-x^2}$ dan $y = \frac{x^2}{4}$. Tentukan luas daerah $D$ tersebut!

![Graph of the two bounding curves with the region D shaded between them on the interval [0,1]](/diagrams/calc1-uas-2024-q04-fig1.svg)

## Hint

The area between two curves is $\int_a^b (\text{upper} - \text{lower})\,dx$. For the exponential term, use the substitution $u = -x^2$.

## Solution

On $[0,1]$ the exponential curve lies above the parabola: at $x = 1$, $8xe^{-x^2} = \frac{8}{e} \approx 2.94$ while $\frac{x^2}{4} = 0.25$, and the two curves only meet at $x = 0$ in this interval. So

$$\text{Luas } D = \int_0^1 \left(8xe^{-x^2} - \frac{x^2}{4}\right) dx.$$

For the first term, substitute $u = -x^2$, $du = -2x\,dx$:

$$\int 8xe^{-x^2}\,dx = -4e^{-x^2} + C, \qquad \int_0^1 8xe^{-x^2}\,dx = -4e^{-1} + 4 = 4 - \frac{4}{e}.$$

The second term is

$$\int_0^1 \frac{x^2}{4}\,dx = \left[\frac{x^3}{12}\right]_0^1 = \frac{1}{12}.$$

Combining,

$$\text{Luas } D = 4 - \frac{4}{e} - \frac{1}{12} = \boxed{\frac{47}{12} - \frac{4}{e}} \approx 2.445.$$
