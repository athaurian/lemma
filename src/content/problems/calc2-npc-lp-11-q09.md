---
id: "calc2-npc-lp-11-q09"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 9
question_label: "A9"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Gunakan Aturan Rantai (Chain Rule) atau diferensiasi implisit untuk mencari turunan yang diminta dari fungsi bersusun atau persamaan implisit berikut

9. Tentukan $\frac{\partial z}{\partial x}$ dan $\frac{\partial z}{\partial y}$ dari $x^{3} + y^{3} + z^{3} + 6xyz = 1$

## Hint

Use $F(x,y,z) = x^{3} + y^{3} + z^{3} + 6xyz - 1 = 0$. The term $6xyz$ depends on $x$ both directly and through $z = z(x,y)$, so its $x$-derivative uses the product rule.

## Solution

Let $F(x,y,z) = x^{3} + y^{3} + z^{3} + 6xyz - 1$. Then

$$F_{x} = 3x^{2} + 6yz, \qquad F_{y} = 3y^{2} + 6xz, \qquad F_{z} = 3z^{2} + 6xy.$$

Therefore

$$\frac{\partial z}{\partial x} = -\frac{F_{x}}{F_{z}} = -\frac{3x^{2} + 6yz}{3z^{2} + 6xy} = -\frac{x^{2} + 2yz}{z^{2} + 2xy},$$

$$\frac{\partial z}{\partial y} = -\frac{F_{y}}{F_{z}} = -\frac{3y^{2} + 6xz}{3z^{2} + 6xy} = -\frac{y^{2} + 2xz}{z^{2} + 2xy}.$$