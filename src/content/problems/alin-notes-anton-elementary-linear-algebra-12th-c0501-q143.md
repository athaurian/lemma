---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q143"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3, Exercise Set 9.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es93"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q143.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 546)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Approximate the time required to execute the forward phase of Gauss-Jordan elimination for a system of 100,000 equations in 100,000 unknowns using a computer that can execute 1 gigaflop per second. Do the same for the backward phase. (See Table 1.)

(b) How many gigaflops per second must a computer be able to execute to find the $LU$-decomposition of a matrix of size $10{,}000 \times 10{,}000$ in less than $0.5$ s? (See Table 1.)

## Hint

(a) Use $\frac{2}{3}n^3$ and $n^2$ with $n = 10^5$ and a speed of $10^9$ flops/s. (b) Solve $\frac{2}{3}(10^4)^3 / t = \text{speed}$ for the speed with $t = 0.5$ s.

## Solution

(a) Forward phase: $\frac{2}{3}(10^5)^3 \approx 6.667 \times 10^{14}$ flops at $10^9$ flops/s takes about $6.667 \times 10^5$ s, roughly 7.7 days. Backward phase: $n^2 = 10^{10}$ flops takes about $10$ s.

(b) The $LU$-decomposition needs about $\frac{2}{3}(10^4)^3 \approx 6.667 \times 10^{11}$ flops. To finish in $0.5$ s the computer must execute

$$\frac{6.667 \times 10^{11}}{0.5} \approx 1.33 \times 10^{12} \text{ flops/s} \approx 1333 \text{ gigaflops/s}.$$
