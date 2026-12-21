---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 0
question_label: "T1"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q117.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 123)"
rubric_files: []
has_diagram: false
---

## Problem

T1. The following table shows the lifting force on an aircraft wing measured in a wind tunnel at various wind velocities. Model the data with an interpolating polynomial of degree 5, and use that polynomial to estimate the lifting force at 2000 ft/s.

| Velocity (100 ft/s) | 1 | 2 | 4 | 8 | 16 | 32 |
| --- | --- | --- | --- | --- | --- | --- |
| Lifting Force (100 lb) | 0 | 3.12 | 15.86 | 33.7 | 81.5 | 123.0 |

## Hint

With six data points there is a unique interpolating polynomial of degree at most 5. Evaluate it at $v = 20$ (2000 ft/s in the table's units).

## Solution

Let $p(v)$ be the degree-5 polynomial through the six points $(1, 0)$, $(2, 3.12)$, $(4, 15.86)$, $(8, 33.7)$, $(16, 81.5)$, $(32, 123.0)$. Interpolation (for example by Lagrange's formula) gives
$$p(20) = \frac{22453953}{108500} \approx 206.95\ (100\ \text{lb}).$$
Since $2000$ ft/s corresponds to $v = 20$ in units of $100$ ft/s, the estimated lifting force is about $20{,}695$ lb.
