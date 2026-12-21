---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.9 (Computer Graphics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex109"
question_number: 9
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q22.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 617 / book p. 603)"
rubric_files: []
has_diagram: false
---

## Problem

Let $(a, b, c)$ be a unit vector normal to the plane $ax + by + cz = 0$, and let $r = (x, y, z)$ be a vector. It can be shown that the mirror image of the vector $r$ through the above plane has coordinates $r_m = (x_m, y_m, z_m)$, where
$$\begin{bmatrix} x_m \\ y_m \\ z_m \end{bmatrix} = M \begin{bmatrix} x \\ y \\ z \end{bmatrix}$$
with
$$M = I - 2nn^T = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} - 2 \begin{bmatrix} a \\ b \\ c \end{bmatrix} \begin{bmatrix} a & b & c \end{bmatrix}.$$

(a) Show that $M^2 = I$ and give a physical reason why this must be so. [Hint: Use the fact that $(a, b, c)$ is a unit vector to show that $n^Tn = 1$.]

(b) Use a computer to show that $\det(M) = -1$.

(c) The eigenvectors of $M$ satisfy the equation
$$\begin{bmatrix} x_m \\ y_m \\ z_m \end{bmatrix} = M \begin{bmatrix} x \\ y \\ z \end{bmatrix} = \lambda \begin{bmatrix} x \\ y \\ z \end{bmatrix}$$
and therefore correspond to those vectors whose direction is not affected by a reflection through the plane. Use a computer to determine the eigenvectors and eigenvalues of $M$, and then give a physical argument to support your answer.

## Hint

Write $n$ for the column $(a, b, c)^T$ with $n^Tn = 1$. Expand $M^2 = (I - 2nn^T)(I - 2nn^T)$, keeping $n^Tn$ together as a scalar.

## Solution

Write $n = \begin{bmatrix} a \\ b \\ c \end{bmatrix}$, so $n^Tn = a^2 + b^2 + c^2 = 1$ because $(a,b,c)$ is a unit vector, and $M = I - 2nn^T$.

**(a)** Expanding,
$$M^2 = (I - 2nn^T)(I - 2nn^T) = I - 4nn^T + 4n(n^Tn)n^T = I - 4nn^T + 4nn^T = I.$$
Physically, $Mr$ is the mirror image of $r$ in the plane, and reflecting twice in the same plane returns the original vector, so $M^2$ must be the identity.

**(b)** By the determinant lemma $\det(I + uv^T) = 1 + v^Tu$ with $u = -2n$ and $v = n$,
$$\det(M) = \det(I - 2nn^T) = 1 - 2n^Tn = 1 - 2 = -1.$$
A computer check with sympy confirms $\det(M) = -1$ for unit vectors $n$. The sign reflects that a mirror image reverses orientation.

**(c)** For $r = n$,
$$Mn = n - 2n(n^Tn) = n - 2n = -n,$$
so $n$ is an eigenvector with eigenvalue $-1$. For any $r$ with $n^Tr = 0$ (that is, $r$ parallel to the mirror plane),
$$Mr = r - 2n(n^Tr) = r,$$
so every such $r$ is an eigenvector with eigenvalue $1$, and the eigenspace is the plane $n^\perp$ (dimension $2$). A computer diagonalization returns the eigenvalues $\{1, 1, -1\}$. Physically, a vector lying in the mirror keeps its direction, and the normal component is reversed, which is exactly what the eigenvalues $1$ and $-1$ describe.
