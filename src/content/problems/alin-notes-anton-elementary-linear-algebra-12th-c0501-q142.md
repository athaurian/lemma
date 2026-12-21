---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3, Exercise Set 9.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es93"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q142.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 546)"
rubric_files: []
has_diagram: false
---

## Problem

The IBM Sequoia computer can operate at speeds in excess of 16 petaflops per second (1 petaflop $= 10^{15}$ flops). Use Table 1 to estimate the time required to perform the following operations on an invertible $100{,}000 \times 100{,}000$ matrix $A$.

(a) Execute the forward phase of Gauss-Jordan elimination.

(b) Execute the backward phase of Gauss-Jordan elimination.

(c) $LU$-decomposition of $A$.

(d) Find $A^{-1}$ by reducing $[A \mid I]$ to $[I \mid A^{-1}]$.

## Hint

With $n = 10^5$ and $1.6 \times 10^{16}$ flops/s, use the cost entries of Table 1.

## Solution

Here $n = 10^5$ and the speed is $1.6 \times 10^{16}$ flops/s.

(a) Forward phase: $\frac{2}{3}n^3 \approx 6.667 \times 10^{14}$ flops, so $t \approx 0.0417$ s.

(b) Backward phase: $n^2 = 10^{10}$ flops, so $t \approx 6.25 \times 10^{-7}$ s.

(c) $LU$-decomposition: $t \approx 0.0417$ s.

(d) Inverse: $2n^3 = 2 \times 10^{15}$ flops, so $t \approx 0.125$ s.
