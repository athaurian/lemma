---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q180"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 180
question_label: "5.3 Exercise 29"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 337 / book p. 323)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The matrices

$$\sigma_1 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}, \qquad \sigma_2 = \begin{bmatrix} 0 & -i \\ i & 0 \end{bmatrix}, \qquad \sigma_3 = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$$

called Pauli spin matrices, are used in quantum mechanics to study particle spin. The Dirac matrices, which are also used in quantum mechanics, are expressed in terms of the Pauli spin matrices and the $2 \times 2$ identity matrix $I_2$ as

$$\beta = \begin{bmatrix} I_2 & 0 \\ 0 & -I_2 \end{bmatrix}, \quad \alpha_x = \begin{bmatrix} 0 & \sigma_1 \\ \sigma_1 & 0 \end{bmatrix}, \quad \alpha_y = \begin{bmatrix} 0 & \sigma_2 \\ \sigma_2 & 0 \end{bmatrix}, \quad \alpha_z = \begin{bmatrix} 0 & \sigma_3 \\ \sigma_3 & 0 \end{bmatrix}.$$

a. Show that $\beta^2 = \alpha_x^2 = \alpha_y^2 = \alpha_z^2$.

b. Matrices $A$ and $B$ for which $AB = -BA$ are said to be anticommutative. Show that the Dirac matrices are anticommutative.

## Hint

Compute in $2 \times 2$ blocks. Each Pauli matrix squares to $I_2$, and for $j \neq k$ the Pauli matrices anticommute, $\sigma_j\sigma_k = -\sigma_k\sigma_j$.

## Solution

a. Square the Pauli matrices:

$$\sigma_1^2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \qquad \sigma_2^2 = \begin{bmatrix} -i\cdot i & 0 \\ 0 & i\cdot(-i) \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \qquad \sigma_3^2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$

Hence

$$\beta^2 = \begin{bmatrix} I_2 & 0 \\ 0 & -I_2 \end{bmatrix}^2 = \begin{bmatrix} I_2 & 0 \\ 0 & I_2 \end{bmatrix} = I_4,$$

and, for example,

$$\alpha_x^2 = \begin{bmatrix} 0 & \sigma_1 \\ \sigma_1 & 0 \end{bmatrix}^2 = \begin{bmatrix} \sigma_1^2 & 0 \\ 0 & \sigma_1^2 \end{bmatrix} = I_4.$$

The same block computation with $\sigma_2$ and $\sigma_3$ gives $\alpha_y^2 = \alpha_z^2 = I_4$, so $\beta^2 = \alpha_x^2 = \alpha_y^2 = \alpha_z^2 = I_4$.

b. First, $\sigma_1\sigma_2 = \begin{bmatrix} i & 0 \\ 0 & -i \end{bmatrix} = i\sigma_3$, $\sigma_2\sigma_3 = i\sigma_1$, and $\sigma_3\sigma_1 = i\sigma_2$, while reversing the order changes the sign, so $\sigma_j\sigma_k + \sigma_k\sigma_j = 0$ for $j \neq k$.

For $\beta$ and the $\alpha$ matrices,

$$\beta\alpha_x = \begin{bmatrix} 0 & \sigma_1 \\ -\sigma_1 & 0 \end{bmatrix} = -\alpha_x\beta,$$

and the same holds with $\sigma_2$ and $\sigma_3$. For two of the $\alpha$ matrices,

$$\alpha_x\alpha_y = \begin{bmatrix} \sigma_1\sigma_2 & 0 \\ 0 & \sigma_1\sigma_2 \end{bmatrix}, \qquad \alpha_y\alpha_x = \begin{bmatrix} \sigma_2\sigma_1 & 0 \\ 0 & \sigma_2\sigma_1 \end{bmatrix},$$

and adding them gives the zero matrix because $\sigma_1\sigma_2 + \sigma_2\sigma_1 = 0$. The same argument applies to the pairs $(\alpha_y, \alpha_z)$ and $(\alpha_z, \alpha_x)$. Every pair of distinct Dirac matrices anticommutes.
