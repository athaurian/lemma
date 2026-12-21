---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 57
question_label: "4.5 Exercise 26"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q57.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The first four Laguerre polynomials [named for the French mathematician Edmond Laguerre (1834–1886)] are
$$1, \quad 1 - t, \quad 2 - 4t + t^2, \quad 6 - 18t + 9t^2 - t^3$$
a. Show that the first four Laguerre polynomials form a basis for $P_3$.

b. Let $B$ be the basis in part (a). Find the coordinate vector of the polynomial
$$p(t) = -10t + 9t^2 - t^3$$
relative to $B$.

## Hint

Write the coefficient vectors relative to $1, t, t^2, t^3$. The resulting matrix is triangular.

## Solution

**a.** The coefficient vectors relative to $1, t, t^2, t^3$ are
$$(1, 0, 0, 0), \quad (1, -1, 0, 0), \quad (2, -4, 1, 0), \quad (6, -18, 9, -1).$$
The matrix with these as columns is lower triangular with diagonal entries $1, -1, 1, -1$, so its determinant is $1 \neq 0$. The four polynomials are linearly independent, and four independent vectors in the four-dimensional space $P_3$ form a basis.

**b.** Write $p(t) = c_1\cdot 1 + c_2(1 - t) + c_3(2 - 4t + t^2) + c_4(6 - 18t + 9t^2 - t^3)$. Comparing coefficients gives
$$c_4 = 1 \ (t^3), \qquad c_3 + 9c_4 = 9 \ (t^2) \Rightarrow c_3 = 0,$$
$$-c_2 - 4c_3 - 18c_4 = -10 \ (t) \Rightarrow c_2 = -8, \qquad c_1 + c_2 + 2c_3 + 6c_4 = 0 \Rightarrow c_1 = 2.$$
Hence
$$[p]_B = (2, -8, 0, 1).$$
