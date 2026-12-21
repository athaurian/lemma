---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q149"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 149
question_label: "6.2 Exercise T2"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q149.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, confirm that the vectors $u$ and $v$ satisfy the Cauchy–Schwarz inequality relative to the stated inner product.

a. $M_{44}$ with the standard inner product:

$$u = \begin{bmatrix} 1 & 0 & 2 & 0 \\ 0 & -1 & 0 & 1 \\ 3 & 0 & 0 & 2 \\ 0 & 4 & -3 & 0 \end{bmatrix} \quad \text{and} \quad v = \begin{bmatrix} 2 & 2 & 1 & 3 \\ 3 & -1 & 0 & 1 \\ 1 & 0 & 0 & -2 \\ -3 & 1 & 2 & 6 \end{bmatrix}$$

b. $R^4$ with the weighted Euclidean inner product with weights $w_1 = 2$, $w_2 = \frac{1}{4}$, $w_3 = \frac{1}{8}$, $w_4 = \frac{1}{8}$:

$$u = (1, -2, 2, 1) \quad \text{and} \quad v = (0, -3, 3, -2)$$

## Hint

Compute $|\langle u,v\rangle|^2$ and $\|u\|^2\|v\|^2$ and compare.

## Solution

a. Multiplying corresponding entries and adding,

$$\langle u,v\rangle = 2+0+2+0+0+1+0+1+3+0+0-4+0+4-6+0 = 3.$$

$$\|u\|^2 = 1+0+4+0+0+1+0+1+9+0+0+4+0+16+9+0 = 45,$$

$$\|v\|^2 = 4+4+1+9+9+1+0+1+1+0+0+4+9+1+4+36 = 84.$$

The inequality holds since $3^2 = 9 \le 3780 = 45\cdot 84$.

b. $\langle u,v\rangle = 2(0)+\frac14(6)+\frac18(6)+\frac18(-2) = \frac32+\frac34-\frac14 = 2$.

$\|u\|^2 = 2+\frac14(4)+\frac18(4)+\frac18(1) = \frac{29}{8}$, $\|v\|^2 = \frac14(9)+\frac18(9)+\frac18(4) = \frac{31}{8}$.

The inequality holds since $2^2 = 4 \le \frac{899}{64} = \frac{29}{8}\cdot\frac{31}{8}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q149.py` recomputes all quantities.
