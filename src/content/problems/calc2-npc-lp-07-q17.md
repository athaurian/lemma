---
id: "calc2-npc-lp-07-q17"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 17
question_label: "A17"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q17.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), sudut rotasi $\theta$, koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya pada sistem koordinat asli. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya.

(Tips: Gunakan rotasi sumbu — dan bila perlu dilanjutkan dengan translasi — untuk menyederhanakan persamaan.)

17. $3x^{2} + 10xy + 3y^{2} - 32 = 0$

## Hint

Since $A = C$, rotate by $\theta = 45^\circ$ with $x = \frac{u-v}{\sqrt{2}}$ and $y = \frac{u+v}{\sqrt{2}}$.

## Solution

$A = C = 3$ and $B = 10$, so $\cot 2\theta = 0$ and $\theta = 45^\circ$. With

$$x = \frac{u-v}{\sqrt{2}}, \qquad y = \frac{u+v}{\sqrt{2}},$$

the quadratic form becomes $3(u^{2}+v^{2}) + 5(u^{2}-v^{2}) = 8u^{2} - 2v^{2}$, hence

$$8u^{2} - 2v^{2} = 32 \iff \frac{u^{2}}{4} - \frac{v^{2}}{16} = 1.$$

This is a hyperbola centered at the origin with its transverse axis along $u = \frac{(1,1)}{\sqrt{2}}$. Here $a^{2} = 4$, $b^{2} = 16$ and $c^{2} = 20$. The asymptotes satisfy $v = \pm 2u$, which in the original coordinates are the lines $y = -3x$ and $y = -\frac{x}{3}$.

- Type: hyperbola
- Rotation angle: $\theta = 45^\circ$
- Center: $(0, 0)$
- Vertices: $(\sqrt{2}, \sqrt{2})$ and $(-\sqrt{2}, -\sqrt{2})$
- Foci: $(\sqrt{10}, \sqrt{10})$ and $(-\sqrt{10}, -\sqrt{10})$
- Asymptotes: $y = -3x$ and $y = -\frac{x}{3}$

![Hyperbola in the original coordinate system with dashed asymptotes and center C, vertices V1 and V2, and foci F1 and F2 marked](/diagrams/calc2-npc-lp-07-q17-fig1.svg)
