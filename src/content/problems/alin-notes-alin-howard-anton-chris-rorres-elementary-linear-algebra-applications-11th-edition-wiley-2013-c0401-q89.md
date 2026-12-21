---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q89"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 32
question_label: "TF"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-transformations"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["False","False","False","False","True","True","True","True"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(h) determine whether the statement is true or false, and justify your answer.

(a) The matrix $\begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{bmatrix}$ is orthogonal.

(b) The matrix $\begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$ is orthogonal.

(c) An $m \times n$ matrix $A$ is orthogonal if $A^TA = I$.

(d) A square matrix whose columns form an orthogonal set is orthogonal.

(e) Every orthogonal matrix is invertible.

(f) If $A$ is an orthogonal matrix, then $A^2$ is orthogonal and $(\det A)^2 = 1$.

(g) Every eigenvalue of an orthogonal matrix has absolute value 1.

(h) If $A$ is a square matrix and $\|A\mathbf{u}\| = 1$ for all unit vectors $\mathbf{u}$, then $A$ is orthogonal.

## Hint

Orthogonal matrices are square and their columns must be unit vectors. Orthogonal matrices preserve norms and have determinant $\pm 1$.

## Solution

(a) False. The matrix is $3 \times 2$, not square, so it cannot be orthogonal by definition. (It does satisfy $A^TA = I_2$, but $AA^T \neq I_3$.)

(b) False. Its columns $(1,2)$ and $(2,1)$ are not unit vectors, and they are not orthogonal since their dot product is $4$.

(c) False. The definition requires $A$ to be square. A non-square matrix can satisfy $A^TA = I$ when its columns are orthonormal, as in (a).

(d) False. The columns must be orthonormal, not merely orthogonal. For example $\begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}$ has orthogonal columns but is not orthogonal.

(e) True. For orthogonal $A$ we have $A^{-1} = A^T$.

(f) True. $A^2$ is a product of orthogonal matrices, hence orthogonal, and $|\det A| = 1$, so $(\det A)^2 = 1$.

(g) True. If $A\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$, then $\|A\mathbf{x}\| = \|\mathbf{x}\|$ gives $|\lambda|\|\mathbf{x}\| = \|\mathbf{x}\|$, hence $|\lambda| = 1$.

(h) True. The hypothesis gives $\|A\mathbf{u}\| = \|\mathbf{u}\|$ for every unit $\mathbf{u}$, and by scaling also for every vector. By Theorem 7.1.3, $A$ is orthogonal.
