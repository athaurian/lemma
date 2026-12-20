---
id: "calc2-npc-lp-04-q08"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 8
question_label: "8"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A - Infinite Sequence. Periksa apakah barisan berikut konvergen atau divergen.

$$a_n = \frac{-n + \sqrt{n^2 + 4(998)(999)}}{2n^{0.998}}$$

## Hint

Multiply the numerator by its conjugate $\sqrt{n^2 + C} + n$ to rationalize, then estimate the size of each factor in the denominator.

## Solution

Write $C = 4\cdot 998\cdot 999 = 3\,988\,008$. Rationalizing the numerator,

$$\sqrt{n^2 + C} - n = \frac{\left(\sqrt{n^2+C}-n\right)\left(\sqrt{n^2+C}+n\right)}{\sqrt{n^2+C}+n} = \frac{C}{\sqrt{n^2+C}+n}.$$

Therefore

$$a_n = \frac{C}{2n^{0.998}\left(\sqrt{n^2+C}+n\right)}.$$

Since $\sqrt{n^2+C} \ge n$, the denominator is at least $2n^{0.998}\cdot n = 2n^{1.998}$, so

$$0 < a_n \le \frac{C}{2n^{1.998}}.$$

As $n \to \infty$, $n^{1.998} \to \infty$ and the upper bound converges to $0$. By the squeeze theorem, $a_n \to 0$ and the sequence is $\boxed{\text{konvergen dengan limit } 0}$.
