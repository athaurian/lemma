---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 111
question_label: "6.2 Exercise 16"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q111.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 372 / book p. 358)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R^4$ have the Euclidean inner product. Find two unit vectors that are orthogonal to all three of the vectors $u = (2, 1, -4, 0)$, $v = (-1, -1, 2, 2)$, and $w = (3, 2, 5, 4)$.

## Hint

Solve the homogeneous system whose rows are $u$, $v$, $w$, then normalize a basis vector of the null space.

## Solution

The vectors orthogonal to $u$, $v$, $w$ form the null space of

$$\begin{bmatrix} 2 & 1 & -4 & 0 \\ -1 & -1 & 2 & 2 \\ 3 & 2 & 5 & 4 \end{bmatrix},$$

whose reduced row echelon form gives the single free variable solution

$$x = t\left(-34, 44, -6, 11\right).$$

The vector $(-34, 44, -6, 11)$ has norm

$$\sqrt{34^2+44^2+6^2+11^2} = \sqrt{1156+1936+36+121} = \sqrt{3249} = 57,$$

so the two unit vectors are $\pm\frac{1}{57}(-34, 44, -6, 11)$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q111.py` checks orthogonality and unit length.
