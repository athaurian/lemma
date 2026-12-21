---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3, Exercise Set 9.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es93"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q139.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 546)"
rubric_files: []
has_diagram: false
---

## Problem

A certain computer can execute 10 gigaflops per second. Use Formula (5) to find the time required to solve the system using Gauss-Jordan elimination.

(a) A system of 1000 equations in 1000 unknowns.

(b) A system of 10,000 equations in 10,000 unknowns.

(c) A system of 100,000 equations in 100,000 unknowns.

## Hint

Formula (5) gives the flop count $\frac{2}{3}n^3 + \frac{3}{2}n^2 - \frac{7}{6}n$. Divide by $10^{10}$ flops per second.

## Solution

With $F(n) = \frac{2}{3}n^3 + \frac{3}{2}n^2 - \frac{7}{6}n$ and a speed of $10^{10}$ flops/s:

(a) $F(1000) = 668{,}165{,}500$ flops, so $t \approx 0.0668$ s.

(b) $F(10{,}000) \approx 6.668 \times 10^{11}$ flops, so $t \approx 66.7$ s.

(c) $F(100{,}000) \approx 6.667 \times 10^{14}$ flops, so $t \approx 66{,}668$ s, about 18.5 hours.
