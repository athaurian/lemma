---
id: "calc2-npc-lp-11-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 5
question_label: "A5"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Gunakan Aturan Rantai (Chain Rule) atau diferensiasi implisit untuk mencari turunan yang diminta dari fungsi bersusun atau persamaan implisit berikut

5. Diberikan $w = x^{2}y^{4}z^{6} - 2xy$, $x = 2p$, $y = 3tq$, $z = 3tp^{2}$, dan $q = 2t$
Tentukan $\frac{\partial w}{\partial t}$ dan $\frac{\partial w}{\partial p}$

## Hint

Since $q = 2t$, the variables reduce to

$$x = 2p, \qquad y = 6t^{2}, \qquad z = 3tp^{2}.$$

Substitute all three so that $w$ becomes a function of $p$ and $t$ alone, then differentiate.

## Solution

With $q = 2t$,

$$x = 2p, \qquad y = 6t^{2}, \qquad z = 3tp^{2}.$$

Then

$$w = (2p)^{2}(6t^{2})^{4}(3tp^{2})^{6} - 2(2p)(6t^{2}) = 3779136\,p^{14}t^{14} - 24pt^{2}.$$

Differentiating,

$$\frac{\partial w}{\partial t} = 14\cdot 3779136\,p^{14}t^{13} - 48pt = 52907904\,p^{14}t^{13} - 48pt,$$

$$\frac{\partial w}{\partial p} = 14\cdot 3779136\,p^{13}t^{14} - 24t^{2} = 52907904\,p^{13}t^{14} - 24t^{2}.$$