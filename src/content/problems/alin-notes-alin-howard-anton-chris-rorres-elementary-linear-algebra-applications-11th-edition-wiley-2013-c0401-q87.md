---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q87"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q87.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

30. Euler's Axis of Rotation Theorem states that: If $A$ is an orthogonal $3 \times 3$ matrix for which $\det(A) = 1$, then multiplication by $A$ is a rotation about a line through the origin in $R^3$. Moreover, if $\mathbf{u}$ is a unit vector along this line, then $A\mathbf{u} = \mathbf{u}$.
(a) Confirm that the following matrix $A$ is orthogonal, that $\det(A) = 1$, and that there is a unit vector $\mathbf{u}$ for which $A\mathbf{u} = \mathbf{u}$.
$$A = \begin{bmatrix} \frac{2}{7} & \frac{3}{7} & \frac{6}{7} \\ \frac{3}{7} & -\frac{6}{7} & \frac{2}{7} \\ \frac{6}{7} & \frac{2}{7} & -\frac{3}{7} \end{bmatrix}$$
(b) Use Formula (3) of Section 4.9 to prove that if $A$ is a $3 \times 3$ orthogonal matrix for which $\det(A) = 1$, then the angle of rotation resulting from multiplication by $A$ satisfies the equation $\cos\theta = \frac{1}{2}[\operatorname{tr}(A) - 1]$. Use this result to find the angle of rotation for the rotation matrix in part (a).

## Hint

For (a) check the rows are orthonormal and solve $(A-I)\mathbf{u} = 0$. For (b) a rotation has eigenvalues $1, e^{i\theta}, e^{-i\theta}$, whose sum is the trace.

## Solution

(a) We check the three requirements.

- Each row has norm 1, for example $\frac{4+9+36}{49} = 1$ for the first row.
- Distinct rows are orthogonal, for example $\frac{6-18+12}{49} = 0$.
- The eigenvalues are $1$, $-1$ and $-1$.
- Their product is $\det A = 1$ and their sum is $\operatorname{tr}A = -1$.

So $A$ is orthogonal with determinant $1$.

Solving $(A-I)\mathbf{u} = \mathbf{0}$ gives
$$\mathbf{u} = \frac{1}{\sqrt{14}}(3, 1, 2).$$
Indeed $A\mathbf{u} = \mathbf{u}$.

(b) If $A$ is a $3 \times 3$ orthogonal matrix with $\det A = 1$, its eigenvalues are $1$, $e^{i\theta}$ and $e^{-i\theta}$ (the real eigenvalue must be $1$ since the determinant is $+1$ and the product of the other two is $1$). Hence
$$\operatorname{tr}(A) = 1 + e^{i\theta} + e^{-i\theta} = 1 + 2\cos\theta,$$
which gives $\cos\theta = \frac{1}{2}[\operatorname{tr}(A) - 1]$.

For $A$ in part (a), $\operatorname{tr}A = \frac{2-6-3}{7} = -1$, so $\cos\theta = \frac{1}{2}(-1-1) = -1$ and $\theta = \pi$.
