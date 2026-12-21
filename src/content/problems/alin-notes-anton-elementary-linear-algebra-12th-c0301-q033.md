---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q033"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 33
question_label: "4.9 Exercise 33"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q033.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

33. Use the result in Exercise 22 to show that the set of points $(x, y, z)$ in $\mathbb{R}^3$ for which the matrix
$$\begin{bmatrix} x & y & z \\ 1 & x & y \end{bmatrix}$$
has rank 1 is the curve with parametric equations $x = t$, $y = t^2$, $z = t^3$.

## Hint

A $2 \times 3$ matrix has rank 1 exactly when all of its $2 \times 2$ minors vanish (the rank is at most 2, and rank 1 means no pair of columns is independent).

## Solution

The $2 \times 2$ minors are
$$D_{12} = x^2 - y,\qquad D_{13} = xy - z,\qquad D_{23} = y^2 - xz.$$
Since $m = 2$, its rank is at most 2. It has rank 1 exactly when no two columns are independent, that is when all three minors vanish:
$$x^2 - y = 0,\qquad xy - z = 0,\qquad y^2 - xz = 0.$$
The first two equations give $y = x^2$ and $z = xy = x^3$. With these, the third becomes $y^2 - xz = x^4 - x \cdot x^3 = 0$, so it is automatic. Writing $x = t$,
$$(x, y, z) = (t, t^2, t^3).$$
Conversely, for every $t$ the matrix $\begin{bmatrix} t & t^2 & t^3 \\ 1 & t & t^2 \end{bmatrix}$ has second row multiplied by $t$ equal to the first row, so its rank is 1 (its second row is nonzero). Hence the set of such points is exactly the curve $x = t$, $y = t^2$, $z = t^3$.
