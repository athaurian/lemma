---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3, Exercise Set 9.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es93"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q141.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 546)"
rubric_files: []
has_diagram: false
---

## Problem

A certain computer can execute 70 gigaflops per second. Use Table 1 to estimate the time required to perform the following operations on the invertible $10{,}000 \times 10{,}000$ matrix $A$.

(a) Execute the forward phase of Gauss-Jordan elimination.

(b) Execute the backward phase of Gauss-Jordan elimination.

(c) $LU$-decomposition of $A$.

(d) Find $A^{-1}$ by reducing $[A \mid I]$ to $[I \mid A^{-1}]$.

## Hint

For $n = 10^4$ use $\frac{2}{3}n^3$ for the forward phase and the $LU$-decomposition, $n^2$ for the backward phase, and $2n^3$ for the inverse.

## Solution

Here $n = 10^4$ and the speed is $7 \times 10^{10}$ flops/s.

(a) Forward phase: $\frac{2}{3}n^3 \approx 6.667 \times 10^{11}$ flops, so $t \approx 9.52$ s.

(b) Backward phase: $n^2 = 10^8$ flops, so $t \approx 0.0014$ s.

(c) $LU$-decomposition: same as the forward phase, $t \approx 9.52$ s.

(d) Inverse: $2n^3 = 2 \times 10^{12}$ flops, so $t \approx 28.6$ s.
