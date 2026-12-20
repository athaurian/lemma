---
id: "calc2-npc-lp-11-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 3
question_label: "A3"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Gunakan Aturan Rantai (Chain Rule) atau diferensiasi implisit untuk mencari turunan yang diminta dari fungsi bersusun atau persamaan implisit berikut

3. Diberikan $w = x^{4} - 4xy^{2} + z^{3}$ dengan $x = \sqrt{t}$, $y = e^{2t}$, $z = \frac{1}{t}$ Tentukan $\frac{dw}{dt}$

## Hint

Substitute $x$, $y$, and $z$ in terms of $t$ and differentiate. Use the product rule for $\sqrt{t}\,e^{4t}$.

## Solution

Substituting gives

$$w(t) = t^{2} - 4\sqrt{t}\,e^{4t} + t^{-3}.$$

Differentiate each term. For the middle term,

$$\frac{d}{dt}\left(4\sqrt{t}\,e^{4t}\right) = 4\left(\frac{e^{4t}}{2\sqrt{t}} + 4\sqrt{t}\,e^{4t}\right) = \frac{2e^{4t}}{\sqrt{t}} + 16\sqrt{t}\,e^{4t}.$$

Therefore

$$\frac{dw}{dt} = 2t - \frac{2e^{4t}}{\sqrt{t}} - 16\sqrt{t}\,e^{4t} - \frac{3}{t^{4}}.$$