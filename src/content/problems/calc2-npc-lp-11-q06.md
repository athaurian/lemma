---
id: "calc2-npc-lp-11-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 6
question_label: "A6"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Gunakan Aturan Rantai (Chain Rule) atau diferensiasi implisit untuk mencari turunan yang diminta dari fungsi bersusun atau persamaan implisit berikut

6. Tentukan $\frac{dy}{dx}$ dari $\cos(2x)\sin(3y) - xy = y^{4} + 9$

## Hint

Write the equation as $F(x,y) = 0$ and use $\frac{dy}{dx} = -\frac{F_{x}}{F_{y}}$. Remember that $y$ depends on $x$ when differentiating terms such as $\sin(3y)$.

## Solution

Let

$$F(x,y) = \cos(2x)\sin(3y) - xy - y^{4} - 9 = 0.$$

Then

$$F_{x} = -2\sin(2x)\sin(3y) - y, \qquad F_{y} = 3\cos(2x)\cos(3y) - x - 4y^{3}.$$

Therefore

$$\frac{dy}{dx} = -\frac{F_{x}}{F_{y}} = \frac{2\sin(2x)\sin(3y) + y}{3\cos(2x)\cos(3y) - x - 4y^{3}}.$$