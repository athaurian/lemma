---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q135"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 135
question_label: "5.2 Exercise 29"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In the case where the matrix

$$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$$

in Exercise 28 is diagonalizable (that is, $(a - d)^2 + 4bc > 0$), find a matrix $P$ that diagonalizes $A$. [Hint: See Exercise 30 of Section 5.1.]

## Hint

The eigenvalues are the roots of $\lambda^2 - (a+d)\lambda + (ad - bc) = 0$. For each eigenvalue $\lambda$, solve $(A - \lambda I)\mathbf{x} = \mathbf{0}$ and use a nonzero solution as a column of $P$.

## Solution

Let

$$\Delta = (a - d)^2 + 4bc > 0.$$

The characteristic polynomial is $p(\lambda) = \lambda^2 - (a+d)\lambda + (ad - bc)$, whose discriminant is $\Delta$, so $A$ has two distinct real eigenvalues

$$\lambda_1 = \frac{(a+d) + \sqrt{\Delta}}{2}, \qquad \lambda_2 = \frac{(a+d) - \sqrt{\Delta}}{2}.$$

For each $i = 1, 2$, a nonzero eigenvector for $\lambda_i$ is

$$\mathbf{v}_i = \begin{bmatrix} b \\ \lambda_i - a \end{bmatrix} \quad \text{if this vector is nonzero}, \qquad \mathbf{v}_i = \begin{bmatrix} \lambda_i - d \\ c \end{bmatrix} \quad \text{otherwise}.$$

Indeed, for the first vector,

$$(A - \lambda_i I)\begin{bmatrix} b \\ \lambda_i - a \end{bmatrix} = \begin{bmatrix} (a - \lambda_i)b + b(\lambda_i - a) \\ cb + (d - \lambda_i)(\lambda_i - a) \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix},$$

where the second entry vanishes because $bc = \lambda_i^2 - (a+d)\lambda_i + ad = (\lambda_i - a)(\lambda_i - d)$ from $p(\lambda_i) = 0$. The second vector is handled symmetrically, since

$$(A - \lambda_i I)\begin{bmatrix} \lambda_i - d \\ c \end{bmatrix} = \begin{bmatrix} (a - \lambda_i)(\lambda_i - d) + bc \\ c(\lambda_i - d) + c(d - \lambda_i) \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.$$

Both formulas can vanish at once only if $b = c = 0$ and $\lambda_i = a = d$, which would give $\Delta = 0$, so under $\Delta > 0$ each $\mathbf{v}_i$ is defined and nonzero.

Taking

$$P = \begin{bmatrix} \mathbf{v}_1 & \mathbf{v}_2 \end{bmatrix}$$

gives an invertible matrix (its columns are eigenvectors for distinct eigenvalues), and

$$P^{-1}AP = \begin{bmatrix} \lambda_1 & 0 \\ 0 & \lambda_2 \end{bmatrix}.$$

For the generic case $b \neq 0$, this is simply

$$P = \begin{bmatrix} b & b \\ \lambda_1 - a & \lambda_2 - a \end{bmatrix}.$$
