---
id: "calc2-npc-lp-11-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 2
question_label: "A2"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Gunakan Aturan Rantai (Chain Rule) atau diferensiasi implisit untuk mencari turunan yang diminta dari fungsi bersusun atau persamaan implisit berikut

2. Diberikan $w = xy^{3} + \sin(xz)$ dengan $x = e^{t}$, $y = t^{2}$, $z = \pi t$. Tentukan $\frac{dw}{dt}$

## Hint

Substitute $x$, $y$, and $z$ in terms of $t$ first. The derivative of $\sin(xz)$ uses the chain rule with the product $xz = \pi t e^{t}$.

## Solution

With $x = e^{t}$, $y = t^{2}$, and $z = \pi t$,

$$w(t) = e^{t}t^{6} + \sin(\pi t e^{t}).$$

For the sine term, $\frac{d}{dt}(\pi t e^{t}) = \pi e^{t}(t+1)$, so

$$\frac{dw}{dt} = e^{t}(t^{6} + 6t^{5}) + \pi e^{t}(t+1)\cos(\pi t e^{t}).$$

Equivalently, $\frac{dw}{dt} = e^{t}\left(t^{6} + 6t^{5} + \pi(t+1)\cos(\pi t e^{t})\right)$.