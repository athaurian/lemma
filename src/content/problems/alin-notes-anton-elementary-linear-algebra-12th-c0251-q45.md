---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 45
question_label: "4.5 Exercise 14"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q45.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the coordinate vector of p relative to the basis $S = \{\mathbf{p}_1, \mathbf{p}_2, \mathbf{p}_3\}$ for $P_2$.

a. $p = 4 - 3x + x^2$; $p_1 = 1$, $p_2 = x$, $p_3 = x^2$

b. $p = 2 - x + x^2$; $p_1 = 1 + x$, $p_2 = 1 + x^2$, $p_3 = x + x^2$

## Hint

Match coefficients of $1$, $x$, and $x^2$ in $p = c_1p_1 + c_2p_2 + c_3p_3$.

## Solution

**a.** The basis is the standard basis, so by inspection
$$[p]_S = (4, -3, 1).$$

**b.** From $c_1(1 + x) + c_2(1 + x^2) + c_3(x + x^2) = 2 - x + x^2$ we get
$$c_1 + c_2 = 2, \qquad c_1 + c_3 = -1, \qquad c_2 + c_3 = 1.$$
Solving gives $c_2 = 2$, $c_3 = -1$, $c_1 = 0$. Hence
$$[p]_S = (0, 2, -1),$$
and indeed $2(1 + x^2) - (x + x^2) = 2 - x + x^2$.
