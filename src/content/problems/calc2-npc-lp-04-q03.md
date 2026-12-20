---
id: "calc2-npc-lp-04-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A - Infinite Sequence. Periksa apakah barisan berikut konvergen atau divergen.

$$\frac{1}{\frac{3}{2}-\frac{1}{4}},\ \frac{2}{\frac{4}{3}-\frac{1}{5}},\ \frac{3}{\frac{5}{4}-\frac{1}{6}},\ \frac{4}{\frac{6}{5}-\frac{1}{7}},\ \cdots$$

## Hint

Write the $k$-th term as one fraction, simplify the denominator, then compare the degrees of the numerator and denominator.

## Solution

The $k$-th term is

$$t_k = \frac{k}{\frac{k+2}{k+1} - \frac{1}{k+3}}.$$

Combine the fractions in the denominator:

$$\frac{k+2}{k+1} - \frac{1}{k+3} = \frac{(k+2)(k+3) - (k+1)}{(k+1)(k+3)} = \frac{k^2 + 4k + 5}{(k+1)(k+3)}.$$

Therefore

$$t_k = \frac{k(k+1)(k+3)}{k^2+4k+5} = \frac{k^3 + 4k^2 + 3k}{k^2+4k+5} = \frac{k + 4 + \frac{3}{k}}{1 + \frac{4}{k} + \frac{5}{k^2}},$$

where the last step divides numerator and denominator by $k^2$. As $k \to \infty$ the numerator grows without bound while the denominator converges to $1$, so $t_k \to \infty$. The terms are unbounded and the sequence is $\boxed{\text{divergen}}$.
