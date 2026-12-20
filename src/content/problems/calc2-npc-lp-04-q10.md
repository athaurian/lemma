---
id: "calc2-npc-lp-04-q10"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 10
question_label: "10"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A - Infinite Sequence. Periksa apakah barisan berikut konvergen atau divergen.

$$a_n = \frac{(n+2)!}{3^{n+2}}$$

## Hint

Compare consecutive terms with the ratio $\frac{a_{n+1}}{a_n}$.

## Solution

The ratio of consecutive terms is

$$\frac{a_{n+1}}{a_n} = \frac{(n+3)!}{3^{n+3}}\cdot\frac{3^{n+2}}{(n+2)!} = \frac{n+3}{3} \to \infty.$$

For $n \ge 4$ the ratio exceeds $2$, so the terms grow at least geometrically from then on. Since all terms are positive, $a_n \to \infty$ and the sequence is $\boxed{\text{divergen}}$ (the factorial grows faster than any exponential).
