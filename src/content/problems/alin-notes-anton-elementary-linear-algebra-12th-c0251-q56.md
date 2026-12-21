---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q56"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 56
question_label: "4.5 Exercise 25"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q56.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The first four Hermite polynomials [named for the French mathematician Charles Hermite (1822–1901)] are
$$1, \quad 2t, \quad -2 + 4t^2, \quad -12t + 8t^3$$
These polynomials have a wide variety of applications in physics and engineering.

a. Show that the first four Hermite polynomials form a basis for $P_3$.

b. Let $B$ be the basis in part (a). Find the coordinate vector of the polynomial
$$p(t) = -1 - 4t + 8t^2 + 8t^3$$
relative to $B$.

## Hint

Write the coefficient vectors relative to $1, t, t^2, t^3$. The resulting matrix is triangular.

## Solution

**a.** The coefficient vectors relative to $1, t, t^2, t^3$ are
$$(1, 0, 0, 0), \quad (0, 2, 0, 0), \quad (-2, 0, 4, 0), \quad (0, -12, 0, 8).$$
The matrix with these as columns is upper triangular with diagonal entries $1, 2, 4, 8$, so its determinant is $64 \neq 0$. The four polynomials are linearly independent, and four independent vectors in the four-dimensional space $P_3$ form a basis.

**b.** Write $p(t) = c_1\cdot 1 + c_2(2t) + c_3(-2 + 4t^2) + c_4(-12t + 8t^3)$. Comparing coefficients gives
$$c_4 = 1 \ (t^3), \qquad c_3 = 2 \ (t^2), \qquad 2c_2 - 12c_4 = -4 \ (t) \Rightarrow c_2 = 4, \qquad c_1 - 2c_3 = -1 \Rightarrow c_1 = 3.$$
Hence
$$[p]_B = (3, 4, 2, 1).$$
