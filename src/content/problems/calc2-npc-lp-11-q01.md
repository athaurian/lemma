---
id: "calc2-npc-lp-11-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 1
question_label: "A1"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Gunakan Aturan Rantai (Chain Rule) atau diferensiasi implisit untuk mencari turunan yang diminta dari fungsi bersusun atau persamaan implisit berikut

1. Diberikan $w = x^{2}yz + \cos(xz)$ dengan $x = t$, $y = t^{2} + 1$, $z = 2$. Tentukan $\frac{dw}{dt}$

## Hint

Substitute the parametrizations first, or apply the chain rule $w'(t) = w_{x}x' + w_{y}y' + w_{z}z'$. Because $z$ is constant, the $z'$ term drops out.

## Solution

With $x = t$, $y = t^{2}+1$, and $z = 2$,

$$w(t) = 2t^{2}(t^{2}+1) + \cos(2t) = 2t^{4} + 2t^{2} + \cos(2t).$$

Differentiating term by term,

$$\frac{dw}{dt} = 8t^{3} + 4t - 2\sin(2t).$$

The chain rule agrees. Since $w_{x} = 2xyz - z\sin(xz)$, $w_{y} = x^{2}z$, and $w_{z} = x^{2}y - x\sin(xz)$,

$$\frac{dw}{dt} = w_{x}\cdot 1 + w_{y}\cdot 2t + w_{z}\cdot 0 = 4t(t^{2}+1) - 2\sin(2t) + 4t^{3},$$

which simplifies to the same result.