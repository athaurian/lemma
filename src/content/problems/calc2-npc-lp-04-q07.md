---
id: "calc2-npc-lp-04-q07"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "A handwritten student solution for this problem exists in LP4.pdf (npc-guide/semester-2/Kalku2/LP/LP4.pdf, p. 1). It is not an official rubric and was not treated as one."
---

## Problem

Bagian A - Infinite Sequence. Periksa apakah barisan berikut konvergen atau divergen.

$$a_n = \frac{\log(n^2)}{n}$$

Berikan eksplanasi anda.

## Hint

Use $\log(n^2) = 2\log n$ and the standard limit $\frac{\log n}{n} \to 0$.

## Solution

By the logarithm rule $\log(n^2) = 2\log n$, so

$$a_n = 2\cdot\frac{\log n}{n}.$$

The numerator grows much more slowly than the denominator. For any base, $\log n = \frac{\ln n}{\ln 10}$ (with $\ln n$ itself for the natural logarithm), and by L'Hôpital's rule

$$\lim_{n\to\infty}\frac{\ln n}{n} = \lim_{n\to\infty}\frac{1/n}{1} = 0.$$

Hence $a_n \to 2\cdot 0 = 0$, and the sequence is $\boxed{\text{konvergen dengan limit } 0}$.
