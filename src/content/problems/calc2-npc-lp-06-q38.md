---
id: "calc2-npc-lp-06-q38"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 38
question_label: "B18"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q38.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat berikut. Sketsakan grafiknya beserta unsur-unsur pentingnya.

Elips, pusat $O(0, 0)$, fokus pada sumbu-y, panjang sumbu minor $= 6$, panjang latus rektum $= 4$. Tentukan persamaan elips tersebut.

## Hint

Foci on the $y$-axis mean the major axis is vertical with $a$ under $y^{2}$ and $b$ under $x^{2}$. The minor axis gives $b$, and the latus rectum is $\frac{2b^{2}}{a}$.

## Solution

Foci on the $y$-axis mean the major axis is vertical, so

$$\frac{x^{2}}{b^{2}} + \frac{y^{2}}{a^{2}} = 1, \qquad a > b.$$

The minor axis has length $6$, hence

$$2b = 6 \quad\Longrightarrow\quad b = 3.$$

The latus rectum is $\frac{2b^{2}}{a}$, so

$$\frac{2\cdot 9}{a} = 4 \quad\Longrightarrow\quad a = \frac{9}{2}.$$

Therefore $a^{2} = \frac{81}{4}$ and the ellipse is

$$\frac{x^{2}}{9} + \frac{y^{2}}{81/4} = 1, \qquad\text{that is}\qquad 9x^{2} + 4y^{2} = 81.$$
