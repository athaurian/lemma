---
id: "calc2-npc-lp-06-q35"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 35
question_label: "B15"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q35.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat berikut. Sketsakan grafiknya beserta unsur-unsur pentingnya.

Elips, pusat $O(0, 0)$, sumbu mayor horizontal, panjang sumbu mayor $= 10$, panjang latus rektum $= \frac{8}{5}$. Tentukan persamaan elips tersebut

## Hint

The latus rectum of an ellipse is $\frac{2b^{2}}{a}$. The major axis gives $a$, so solve for $b^{2}$.

## Solution

The major axis is horizontal with length $10$, so

$$2a = 10 \quad\Longrightarrow\quad a = 5.$$

The latus rectum of an ellipse is $\frac{2b^{2}}{a}$, hence

$$\frac{2b^{2}}{5} = \frac{8}{5} \quad\Longrightarrow\quad b^{2} = 4.$$

Therefore the ellipse is

$$\frac{x^{2}}{25} + \frac{y^{2}}{4} = 1.$$
