---
id: "calc2-npc-lp-06-q32"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 32
question_label: "B12"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q32.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat berikut. Sketsakan grafiknya beserta unsur-unsur pentingnya.

Diketahui sebuah elips mempunyai eksentrisitas $e = \frac{\sqrt{5}}{3}$ dan salah satu garis direktriksnya sama dengan garis direktriks parabola $x^{2} = 12y$. Tentukan persamaan elips tersebut dengan asumsi pusatnya di $O(0, 0)$

## Hint

Find the directrix of the parabola first. A horizontal directrix forces the ellipse's major axis to be vertical, where the directrix is $y = \pm\frac{a}{e}$.

## Solution

For the parabola $x^{2} = 12y$ we have $4p = 12$, so $p = 3$ and the directrix is

$$y = -p = -3.$$

For an ellipse centered at the origin with a horizontal directrix, the major axis is vertical, so the equation has the form

$$\frac{x^{2}}{b^{2}} + \frac{y^{2}}{a^{2}} = 1, \qquad a > b,$$

with directrices $y = \pm\frac{a}{e}$. Matching $-\frac{a}{e} = -3$ and $e = \frac{\sqrt{5}}{3}$ gives

$$a = 3e = \sqrt{5}.$$

Then

$$b^{2} = a^{2}(1 - e^{2}) = 5\left(1 - \frac{5}{9}\right) = \frac{20}{9}.$$

Therefore the ellipse is

$$\frac{x^{2}}{20/9} + \frac{y^{2}}{5} = 1, \qquad\text{that is}\qquad 9x^{2} + 4y^{2} = 20.$$
