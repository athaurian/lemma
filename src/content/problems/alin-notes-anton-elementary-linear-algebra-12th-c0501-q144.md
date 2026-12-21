---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3, Exercise Set 9.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es93"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q144.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 546)"
rubric_files: []
has_diagram: false
---

## Problem

About how many teraflops per second must a computer be able to execute to find the inverse $100{,}000 \times 100{,}000$ matrix in less than $0.5$ s? (1 teraflop $= 10^{12}$ flops.)

## Hint

From Table 1, computing $A^{-1}$ costs about $2n^3$ flops.

## Solution

For $n = 10^5$, finding $A^{-1}$ costs about $2n^3 = 2 \times 10^{15}$ flops. To finish in $0.5$ s the speed must be

$$\frac{2 \times 10^{15}}{0.5} = 4 \times 10^{15} \text{ flops/s} = 4000 \text{ teraflops/s}.$$
