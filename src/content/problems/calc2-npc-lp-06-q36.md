---
id: "calc2-npc-lp-06-q36"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 36
question_label: "B16"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q36.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat berikut. Sketsakan grafiknya beserta unsur-unsur pentingnya.

Hiperbola, pusat $O(0, 0)$, asimtot $y = \pm\frac{3}{2}x$, transverse axis vertikal, melalui titik $P(2, 3\sqrt{2})$. Tentukan persamaan hiperbola tersebut

## Hint

For a vertical transverse axis the asymptotes are $y = \pm\frac{a}{b}x$, so $a : b = 3 : 2$. Write the equation with a scale factor and use the point $P$.

## Solution

With a vertical transverse axis the hyperbola has the form

$$\frac{y^{2}}{a^{2}} - \frac{x^{2}}{b^{2}} = 1,$$

and its asymptotes are $y = \pm\frac{a}{b}x$. Matching $\frac{a}{b} = \frac{3}{2}$,

$$a = 3k, \qquad b = 2k.$$

The point $P(2, 3\sqrt{2})$ lies on the hyperbola:

$$\frac{(3\sqrt{2})^{2}}{9k^{2}} - \frac{2^{2}}{4k^{2}} = 1 \quad\Longrightarrow\quad \frac{18}{9k^{2}} - \frac{4}{4k^{2}} = 1 \quad\Longrightarrow\quad \frac{2}{k^{2}} - \frac{1}{k^{2}} = 1,$$

so $k^{2} = 1$ and $k = 1$. Hence $a = 3$, $b = 2$, and the hyperbola is

$$\frac{y^{2}}{9} - \frac{x^{2}}{4} = 1.$$
