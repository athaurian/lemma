---
id: "calc2-npc-lp-07-q14"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 14
question_label: "A14"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q14.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), sudut rotasi $\theta$, koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya pada sistem koordinat asli. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya.

(Tips: Gunakan rotasi sumbu — dan bila perlu dilanjutkan dengan translasi — untuk menyederhanakan persamaan.)

14. $x^{2} - 4xy + 4y^{2} - 5\sqrt{5}x - 5 = 0$

## Hint

The quadratic part is $(x-2y)^{2}$. The rotation that removes the $xy$ term satisfies $\tan 2\theta = \frac{B}{A-C} = \frac{4}{3}$, so $\tan\theta = \frac{1}{2}$.

## Solution

$A = 1$, $B = -4$, $C = 4$, so $\tan 2\theta = \frac{B}{A-C} = \frac{4}{3}$ and $\tan\theta = \frac{1}{2}$, that is $\theta = \arctan\frac{1}{2} \approx 26.57^\circ$. Use $\sin\theta = \frac{1}{\sqrt{5}}$, $\cos\theta = \frac{2}{\sqrt{5}}$ and set

$$x = \frac{2X - Y}{\sqrt{5}}, \qquad y = \frac{X + 2Y}{\sqrt{5}}.$$

Then $x - 2y = -\sqrt{5}\,Y$ and $x = \frac{2X-Y}{\sqrt{5}}$, so

$$5Y^{2} - 5\sqrt{5}\frac{2X-Y}{\sqrt{5}} - 5 = 0$$
$$5Y^{2} + 5Y - 10X - 5 = 0$$
$$\left(Y + \frac{1}{2}\right)^{2} = 2\left(X + \frac{5}{8}\right).$$

This is a parabola opening toward $+X = \frac{(2,1)}{\sqrt{5}}$ with $4p = 2$, $p = \frac{1}{2}$.

- Type: parabola
- Rotation angle: $\theta = \arctan\frac{1}{2} \approx 26.57^\circ$
- Vertex: $\left(-\frac{3\sqrt{5}}{20}, -\frac{13\sqrt{5}}{40}\right)$
- Focus: $\left(\frac{\sqrt{5}}{20}, -\frac{9\sqrt{5}}{40}\right)$
- Directrix: $2x + y = -\frac{9\sqrt{5}}{8}$

![Parabola in the original coordinate system with vertex V, focus F, and the directrix dashed](/diagrams/calc2-npc-lp-07-q14-fig1.svg)
