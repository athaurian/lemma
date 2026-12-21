---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 63
question_label: "Supplementary Exercise 14"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, suppose that $A$ is a $4 \times 4$ matrix in which $\det(M_j)$ is the determinant of the $j$th principal submatrix of $A$. Determine whether $A$ is positive definite, negative definite, or indefinite.

a. $\det(M_1) < 0$, $\det(M_2) > 0$, $\det(M_3) < 0$, $\det(M_4) > 0$

b. $\det(M_1) > 0$, $\det(M_2) > 0$, $\det(M_3) > 0$, $\det(M_4) > 0$

c. $\det(M_1) < 0$, $\det(M_2) < 0$, $\det(M_3) < 0$, $\det(M_4) < 0$

d. $\det(M_1) > 0$, $\det(M_2) < 0$, $\det(M_3) > 0$, $\det(M_4) < 0$

e. $\det(M_1) = 0$, $\det(M_2) < 0$, $\det(M_3) = 0$, $\det(M_4) > 0$

f. $\det(M_1) = 0$, $\det(M_2) > 0$, $\det(M_3) = 0$, $\det(M_4) = 0$

## Hint

Apply Sylvester's criterion: positive definite needs all leading minors positive, negative definite needs them alternating in sign starting negative. A zero minor rules out definiteness.

## Solution

**a. Negative definite.** The signs $-,+,-,+$ alternate starting with a negative first minor, which is Sylvester's criterion for negative definiteness.

**b. Positive definite.** All leading principal minors are positive.

**c. Indefinite.** The signs do not alternate and are not all positive.

**d. Indefinite.** The signs neither alternate starting negative nor are all positive.

**e. Indefinite.** Since $\det(M_1) = 0$, $A$ is not definite. The negative second minor shows it is not positive semidefinite either.

**f. Indefinite.** Since $\det(M_1) = 0$ and $\det(M_4) = 0$, $A$ is singular and cannot be definite. (Strictly, with a zero first minor the definiteness tests are inconclusive, but $A$ is certainly not positive or negative definite.)
