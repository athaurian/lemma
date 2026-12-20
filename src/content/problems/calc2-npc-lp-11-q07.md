---
id: "calc2-npc-lp-11-q07"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 7
question_label: "A7"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Gunakan Aturan Rantai (Chain Rule) atau diferensiasi implisit untuk mencari turunan yang diminta dari fungsi bersusun atau persamaan implisit berikut

7. Tentukan $\frac{\partial z}{\partial x}$ dan $\frac{\partial z}{\partial y}$ dari $z^{3}y^{4} - x^{2}\cos(2y - 4z) = 4z$

## Hint

Treat $z$ as a function of $x$ and $y$ and differentiate implicitly through $F(x,y,z) = z^{3}y^{4} - x^{2}\cos(2y-4z) - 4z = 0$. Then $\frac{\partial z}{\partial x} = -\frac{F_{x}}{F_{z}}$ and $\frac{\partial z}{\partial y} = -\frac{F_{y}}{F_{z}}$.

## Solution

Write the equation as $F(x,y,z) = z^{3}y^{4} - x^{2}\cos(2y-4z) - 4z = 0$. The partial derivatives are

$$F_{x} = -2x\cos(2y-4z), \qquad F_{y} = 4y^{3}z^{3} + 2x^{2}\sin(2y-4z), \qquad F_{z} = 3z^{2}y^{4} - 4x^{2}\sin(2y-4z) - 4.$$

Therefore

$$\frac{\partial z}{\partial x} = -\frac{F_{x}}{F_{z}} = \frac{2x\cos(2y-4z)}{3y^{4}z^{2} - 4x^{2}\sin(2y-4z) - 4},$$

$$\frac{\partial z}{\partial y} = -\frac{F_{y}}{F_{z}} = -\frac{4y^{3}z^{3} + 2x^{2}\sin(2y-4z)}{3y^{4}z^{2} - 4x^{2}\sin(2y-4z) - 4}.$$