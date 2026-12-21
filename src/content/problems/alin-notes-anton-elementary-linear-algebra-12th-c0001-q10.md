---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q10.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, determine whether the given 3-tuple is a solution of the linear system

$$\begin{aligned} x + 2y - 2z &= 3 \\ 3x - y + z &= 1 \\ -x + 5y - 5z &= 5 \end{aligned}$$

a. $\left(\frac{5}{7}, \frac{8}{7}, 1\right)$

b. $\left(\frac{5}{7}, \frac{8}{7}, 0\right)$

c. $(5, 8, 1)$

d. $\left(\frac{5}{7}, \frac{10}{7}, \frac{2}{7}\right)$

e. $\left(\frac{5}{7}, \frac{22}{7}, 2\right)$

## Hint

Substitute $x$, $y$, $z$ into all three equations. One false equation rules the triple out.

## Solution

a. $\frac{5}{7} + \frac{16}{7} - 2 = 1 \neq 3$: not a solution.

b. $\frac{5}{7} + \frac{16}{7} - 0 = 3$, $\frac{15}{7} - \frac{8}{7} + 0 = 1$, $-\frac{5}{7} + \frac{40}{7} - 0 = 5$: solution.

c. $5 + 16 - 2 = 19 \neq 3$: not a solution.

d. $\frac{5}{7} + \frac{20}{7} - \frac{4}{7} = 3$, $\frac{15}{7} - \frac{10}{7} + \frac{2}{7} = 1$, $-\frac{5}{7} + \frac{50}{7} - \frac{10}{7} = 5$: solution.

e. $\frac{5}{7} + \frac{44}{7} - 4 = 3$, $\frac{15}{7} - \frac{22}{7} + 2 = 1$, $-\frac{5}{7} + \frac{110}{7} - 10 = 5$: solution.

The solutions are (b), (d), and (e).
