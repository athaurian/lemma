---
id: "calc2-npc-lp-11-q08"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 8
question_label: "A8"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Gunakan Aturan Rantai (Chain Rule) atau diferensiasi implisit untuk mencari turunan yang diminta dari fungsi bersusun atau persamaan implisit berikut

8. Tentukan $\frac{\partial z}{\partial x}$ dan $\frac{\partial z}{\partial y}$ dari $e^{xz} + y\ln(z) = \sin(x+y)$

## Hint

Move everything to one side to get $F(x,y,z) = e^{xz} + y\ln(z) - \sin(x+y) = 0$, then use implicit differentiation with $z = z(x,y)$.

## Solution

With $F(x,y,z) = e^{xz} + y\ln(z) - \sin(x+y)$,

$$F_{x} = ze^{xz} - \cos(x+y), \qquad F_{y} = \ln(z) - \cos(x+y), \qquad F_{z} = xe^{xz} + \frac{y}{z}.$$

Hence

$$\frac{\partial z}{\partial x} = -\frac{F_{x}}{F_{z}} = \frac{\cos(x+y) - ze^{xz}}{xe^{xz} + \frac{y}{z}} = \frac{z\left(\cos(x+y) - ze^{xz}\right)}{xze^{xz} + y},$$

$$\frac{\partial z}{\partial y} = -\frac{F_{y}}{F_{z}} = \frac{\cos(x+y) - \ln(z)}{xe^{xz} + \frac{y}{z}} = \frac{z\left(\cos(x+y) - \ln(z)\right)}{xze^{xz} + y}.$$