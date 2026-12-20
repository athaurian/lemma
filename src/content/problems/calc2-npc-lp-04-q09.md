---
id: "calc2-npc-lp-04-q09"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 9
question_label: "9"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A - Infinite Sequence. Periksa apakah barisan berikut konvergen atau divergen.

$$a_n = e^{-n}\sin(2n)$$

## Hint

Bound the sine factor and use the squeeze theorem.

## Solution

Since $\left|\sin(2n)\right| \le 1$,

$$0 \le \left|a_n\right| = e^{-n}\left|\sin(2n)\right| \le e^{-n}.$$

As $n \to \infty$, $e^{-n} \to 0$, so by the squeeze theorem $a_n \to 0$. The sequence is $\boxed{\text{konvergen dengan limit } 0}$.
