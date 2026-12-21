---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3, Exercise Set 9.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es93"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q140.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 546)"
rubric_files: []
has_diagram: false
---

## Problem

A certain computer can execute 100 gigaflops per second. Use Formula (5) to find the time required to solve the system using Gauss-Jordan elimination.

(a) A system of 10,000 equations in 10,000 unknowns.

(b) A system of 100,000 equations in 100,000 unknowns.

(c) A system of 1,000,000 equations in 1,000,000 unknowns.

## Hint

Divide the flop count $\frac{2}{3}n^3 + \frac{3}{2}n^2 - \frac{7}{6}n$ by $10^{11}$ flops per second.

## Solution

(a) $F(10{,}000) \approx 6.668 \times 10^{11}$ flops at $10^{11}$ flops/s gives $t \approx 6.67$ s.

(b) $F(100{,}000) \approx 6.667 \times 10^{14}$ flops gives $t \approx 6667$ s, about 1.85 hours.

(c) $F(1{,}000{,}000) \approx 6.667 \times 10^{17}$ flops gives $t \approx 6.667 \times 10^{6}$ s, about 77.2 days.
