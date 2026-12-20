---
id: "calc2-npc-lp-11-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 4
question_label: "A4"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Gunakan Aturan Rantai (Chain Rule) atau diferensiasi implisit untuk mencari turunan yang diminta dari fungsi bersusun atau persamaan implisit berikut

4. Diberikan $z = 6x + y^{2}\tan(x)$, $x = p^{2} - 3t$, $y = s^{2} - t^{2}$ dan $p = e^{3s}$ Tentukan $\frac{\partial z}{\partial t}$ dan $\frac{\partial z}{\partial s}$

## Hint

Use the multivariate chain rule. Since $p = e^{3s}$, first write $x = e^{6s} - 3t$ so that $\frac{\partial x}{\partial s} = 6e^{6s}$ and $\frac{\partial x}{\partial t} = -3$.

## Solution

The inner derivatives are

$$\frac{\partial x}{\partial t} = -3, \qquad \frac{\partial y}{\partial t} = -2t, \qquad \frac{\partial x}{\partial s} = 2p\cdot 3e^{3s} = 6e^{6s}, \qquad \frac{\partial y}{\partial s} = 2s.$$

For $z = 6x + y^{2}\tan(x)$,

$$z_{x} = 6 + y^{2}\sec^{2}(x), \qquad z_{y} = 2y\tan(x).$$

Hence

$$\frac{\partial z}{\partial t} = \left(6 + y^{2}\sec^{2}(x)\right)(-3) + 2y\tan(x)(-2t) = -18 - 3y^{2}\sec^{2}(x) - 4ty\tan(x),$$

and

$$\frac{\partial z}{\partial s} = \left(6 + y^{2}\sec^{2}(x)\right)6e^{6s} + 2y\tan(x)(2s) = 36e^{6s} + 6y^{2}e^{6s}\sec^{2}(x) + 4sy\tan(x),$$

where $x = e^{6s} - 3t$ and $y = s^{2} - t^{2}$.