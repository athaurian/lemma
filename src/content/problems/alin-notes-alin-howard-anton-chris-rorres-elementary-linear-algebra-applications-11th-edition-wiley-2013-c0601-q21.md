---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.9 (Computer Graphics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex109"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 616 / book p. 602)"
rubric_files: []
has_diagram: false
---

## Problem

For the three rotation matrices given with Views 4, 5, and 6, show that
$$R^{-1} = R^T.$$
(A matrix with this property is called an orthogonal matrix. See Section 7.1.)

## Hint

Compute $R^TR$ directly, using $\cos^2\theta + \sin^2\theta = 1$.

## Solution

The three rotation matrices are
$$R_x(\theta) = \begin{bmatrix} 1 & 0 & 0 \\ 0 & \cos\theta & -\sin\theta \\ 0 & \sin\theta & \cos\theta \end{bmatrix}, \quad R_y(\theta) = \begin{bmatrix} \cos\theta & 0 & \sin\theta \\ 0 & 1 & 0 \\ -\sin\theta & 0 & \cos\theta \end{bmatrix}, \quad R_z(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$

For $R_z$,
$$R_z^TR_z = \begin{bmatrix} \cos\theta & \sin\theta & 0 \\ -\sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} \cos^2\theta + \sin^2\theta & 0 & 0 \\ 0 & \cos^2\theta + \sin^2\theta & 0 \\ 0 & 0 & 1 \end{bmatrix} = I_3.$$
The same computation for $R_x$ uses only the $2 \times 2$ block $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ and its transpose, and for $R_y$ the block $\begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}$, and both products equal $I_2$ by $\cos^2\theta + \sin^2\theta = 1$.

Since $R^TR = I$, the matrix $R^T$ is a left inverse of $R$. A square matrix with a left inverse is invertible and $R^{-1} = R^T$. Geometrically, the transpose of a rotation matrix is the rotation back by $-\theta$, which is the inverse rotation.
