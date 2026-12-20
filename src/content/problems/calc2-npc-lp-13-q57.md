---
id: "calc2-npc-lp-13-q57"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 57
question_label: "D12"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q57.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian D. Carilah luas permukaan dari permukaan yang ditunjukkan. Buatlah sketsa untuk setiap kasus.

12. Bagian dari bola $x^{2}+y^{2}+z^{2}=9$ yang terletak di luar batas silinder $x^{2}+y^{2}=1$.

## Hint

It is easier to subtract the part inside the cylinder from the whole sphere. Each cap inside has $dS = \frac{3}{\sqrt{9-r^{2}}}\,r\,dr\,d\theta$ over $r \le 1$.

## Solution

The whole sphere of radius $3$ has area $4\pi\cdot 9 = 36\pi$. The part inside the cylinder $r \le 1$ consists of two caps. For $z = \sqrt{9-r^{2}}$,

$$dS = \frac{3}{\sqrt{9-r^{2}}}\,r\,dr\,d\theta,$$

so one cap has area

$$\int_{0}^{2\pi}\int_{0}^{1}\frac{3r}{\sqrt{9-r^{2}}}\,dr\,d\theta = 2\pi\left[-3\sqrt{9-r^{2}}\right]_{0}^{1} = 6\pi\left(3-2\sqrt{2}\right).$$

Two caps give $12\pi\left(3-2\sqrt{2}\right)$. Therefore

$$S = 36\pi - 12\pi\left(3-2\sqrt{2}\right) = 24\pi\sqrt{2}.$$

$$\boxed{24\pi\sqrt{2}}$$
