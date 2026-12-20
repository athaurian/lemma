---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q197"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q197.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files: []
has_diagram: false
---
## Problem

Show that the matrix
$$A = \begin{bmatrix} \cos\theta & \sin\theta & 0 \\ -\sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix}$$
is invertible for all values of $\theta$; then find $A^{-1}$ using Theorem 2.3.6.

## Hint

Expand the determinant along the third row or use $\cos^2\theta + \sin^2\theta = 1$. Theorem 2.3.6 gives $A^{-1} = \operatorname{adj}(A)/\det(A)$.

## Solution

Expanding along the third row,
$$\det(A) = 1 \cdot \begin{vmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{vmatrix} = \cos^2\theta + \sin^2\theta = 1.$$
The determinant equals $1$ for every value of $\theta$, so $A$ is invertible for all $\theta$. The nine cofactors are
$$C_{11} = \cos\theta, \quad C_{12} = \sin\theta, \quad C_{13} = 0,$$
$$C_{21} = -\sin\theta, \quad C_{22} = \cos\theta, \quad C_{23} = 0,$$
$$C_{31} = 0, \quad C_{32} = 0, \quad C_{33} = \cos^2\theta + \sin^2\theta = 1,$$
so
$$\operatorname{adj}(A) = \begin{bmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
Theorem 2.3.6 gives
$$A^{-1} = \frac{1}{\det(A)}\operatorname{adj}(A) = \begin{bmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix},$$
which is also $A^{T}$, as expected for a rotation matrix.
