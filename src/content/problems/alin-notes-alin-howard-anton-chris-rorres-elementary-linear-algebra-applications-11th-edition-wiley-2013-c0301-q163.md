---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q163"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q163.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 339 / book p. 325)"
rubric_files: []
has_diagram: false
---

## Problem

29. The matrices

$$\sigma_1 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}, \qquad \sigma_2 = \begin{bmatrix} 0 & -i \\ i & 0 \end{bmatrix}, \qquad \sigma_3 = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$$

called Pauli spin matrices, are used in quantum mechanics to study particle spin. The Dirac matrices, which are also used in quantum mechanics, are expressed in terms of the Pauli spin matrices and the $2 \times 2$ identity matrix $I_2$ as

$$\beta = \begin{bmatrix} I_2 & 0 \\ 0 & -I_2 \end{bmatrix}, \quad \alpha_x = \begin{bmatrix} 0 & \sigma_1 \\ \sigma_1 & 0 \end{bmatrix}, \quad \alpha_y = \begin{bmatrix} 0 & \sigma_2 \\ \sigma_2 & 0 \end{bmatrix}, \quad \alpha_z = \begin{bmatrix} 0 & \sigma_3 \\ \sigma_3 & 0 \end{bmatrix}$$

(a) Show that $\beta^2 = \alpha_x^2 = \alpha_y^2 = \alpha_z^2$.

(b) Matrices $A$ and $B$ for which $AB = -BA$ are said to be anticommutative. Show that the Dirac matrices are anticommutative.

## Hint

Use block multiplication and the identities $\sigma_1^2 = \sigma_2^2 = \sigma_3^2 = I_2$, $\sigma_1\sigma_2 = i\sigma_3 = -\sigma_2\sigma_1$, $\sigma_2\sigma_3 = i\sigma_1 = -\sigma_3\sigma_2$, and $\sigma_3\sigma_1 = i\sigma_2 = -\sigma_1\sigma_3$.

## Solution

First note that

$$\sigma_1^2 = \sigma_2^2 = \sigma_3^2 = I_2,$$

and that distinct Pauli matrices anticommute, for example

$$\sigma_1\sigma_2 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 0 & -i \\ i & 0 \end{bmatrix} = \begin{bmatrix} i & 0 \\ 0 & -i \end{bmatrix} = i\sigma_3, \qquad \sigma_2\sigma_1 = -i\sigma_3 = -\sigma_1\sigma_2.$$

The other pairs are similar: $\sigma_2\sigma_3 = i\sigma_1 = -\sigma_3\sigma_2$ and $\sigma_3\sigma_1 = i\sigma_2 = -\sigma_1\sigma_3$.

(a) By block multiplication,

$$\beta^2 = \begin{bmatrix} I_2 & 0 \\ 0 & -I_2 \end{bmatrix}^2 = \begin{bmatrix} I_2 & 0 \\ 0 & I_2 \end{bmatrix} = I_4,$$

and, for example,

$$\alpha_x^2 = \begin{bmatrix} 0 & \sigma_1 \\ \sigma_1 & 0 \end{bmatrix}^2 = \begin{bmatrix} \sigma_1^2 & 0 \\ 0 & \sigma_1^2 \end{bmatrix} = \begin{bmatrix} I_2 & 0 \\ 0 & I_2 \end{bmatrix} = I_4.$$

The same computation with $\sigma_2$ and $\sigma_3$ gives $\alpha_y^2 = \alpha_z^2 = I_4$. Hence all four squares are equal to $I_4$.

(b) For $\beta$ and $\alpha_x$:

$$\beta\alpha_x = \begin{bmatrix} I_2 & 0 \\ 0 & -I_2 \end{bmatrix}\begin{bmatrix} 0 & \sigma_1 \\ \sigma_1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & \sigma_1 \\ -\sigma_1 & 0 \end{bmatrix} = -\begin{bmatrix} 0 & -\sigma_1 \\ \sigma_1 & 0 \end{bmatrix} = -\alpha_x\beta,$$

and the same computation gives $\beta\alpha_y = -\alpha_y\beta$ and $\beta\alpha_z = -\alpha_z\beta$.

For two of the $\alpha$ matrices, using the block-diagonal products,

$$\alpha_x\alpha_y = \begin{bmatrix} \sigma_1\sigma_2 & 0 \\ 0 & \sigma_1\sigma_2 \end{bmatrix}, \qquad \alpha_y\alpha_x = \begin{bmatrix} \sigma_2\sigma_1 & 0 \\ 0 & \sigma_2\sigma_1 \end{bmatrix} = -\begin{bmatrix} \sigma_1\sigma_2 & 0 \\ 0 & \sigma_1\sigma_2 \end{bmatrix} = -\alpha_x\alpha_y,$$

and the same argument with the other pairs of Pauli matrices gives $\alpha_x\alpha_z = -\alpha_z\alpha_x$ and $\alpha_y\alpha_z = -\alpha_z\alpha_y$. Every pair of distinct Dirac matrices therefore anticommutes.
