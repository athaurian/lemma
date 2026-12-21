---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q209"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 43
question_label: "43"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 140)"
rubric_files: []
has_diagram: false
---

## Problem

A matrix in which the entries in each row (or in each column) form a geometric progression starting with $1$ is called a Vandermonde matrix in honor of the French medical doctor, mathematician, and musician Alexandre-Théophile Vandermonde (February 28, 1735–January 1, 1796). Here are two examples.

$$V = \begin{bmatrix} 1 & 1 & 1 \\ a & b & c \\ a^{2} & b^{2} & c^{2} \end{bmatrix} \quad \text{and} \quad V = \begin{bmatrix} 1 & 1 & 1 & 1 \\ a & b & c & d \\ a^{2} & b^{2} & c^{2} & d^{2} \\ a^{3} & b^{3} & c^{3} & d^{3} \end{bmatrix}$$

Vandermonde matrices arise in a variety of applications, such as polynomial interpolation (see Formula (14) and Example 6 of Section 1.10). Use cofactor expansion to prove that

$$\begin{vmatrix} 1 & 1 & 1 \\ x_{1} & x_{2} & x_{3} \\ x_{1}^{2} & x_{2}^{2} & x_{3}^{2} \end{vmatrix} = (x_{2} - x_{1})(x_{3} - x_{1})(x_{3} - x_{2}).$$

## Hint

Expand along the first column, then factor the resulting expression by grouping.

## Solution

Expanding along the first column:

$$\begin{aligned} \begin{vmatrix} 1 & 1 & 1 \\ x_{1} & x_{2} & x_{3} \\ x_{1}^{2} & x_{2}^{2} & x_{3}^{2} \end{vmatrix} &= 1 \begin{vmatrix} x_{2} & x_{3} \\ x_{2}^{2} & x_{3}^{2} \end{vmatrix} - x_{1} \begin{vmatrix} 1 & 1 \\ x_{2}^{2} & x_{3}^{2} \end{vmatrix} + x_{1}^{2} \begin{vmatrix} 1 & 1 \\ x_{2} & x_{3} \end{vmatrix} \\ &= (x_{2}x_{3}^{2} - x_{3}x_{2}^{2}) - x_{1}(x_{3}^{2} - x_{2}^{2}) + x_{1}^{2}(x_{3} - x_{2}) \\ &= (x_{3} - x_{2})\left[x_{2}x_{3} - x_{1}(x_{3} + x_{2}) + x_{1}^{2}\right] \\ &= (x_{3} - x_{2})\left[x_{1}^{2} - x_{1}x_{3} - x_{1}x_{2} + x_{2}x_{3}\right] \\ &= (x_{3} - x_{2})\left[x_{1}(x_{1} - x_{3}) - x_{2}(x_{1} - x_{3})\right] \\ &= (x_{3} - x_{2})(x_{1} - x_{2})(x_{1} - x_{3}) \\ &= (x_{2} - x_{1})(x_{3} - x_{1})(x_{3} - x_{2}), \end{aligned}$$

where the last step uses $x_{3} - x_{2}$, $-(x_{1} - x_{2}) = x_{2} - x_{1}$ and $-(x_{1} - x_{3}) = x_{3} - x_{1}$. The determinant also vanishes exactly when two of $x_{1}, x_{2}, x_{3}$ coincide, as the factored form shows.
