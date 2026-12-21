---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 501 / book p. 487)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-21, find the determinant and the eigenvalues of the linear operator $T$.

$T : R^3 \to R^3$, where
$$T(x_1, x_2, x_3) = (x_1 - x_2, x_2 - x_3, x_3 - x_1)$$

## Hint

Build the standard matrix, then use $\det(\lambda I - A)$.

## Solution

The standard matrix is
$$[T] = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ -1 & 0 & 1 \end{bmatrix}.$$
Each row sums to $0$, so $(1,1,1)^T$ lies in the kernel and $\det(T) = 0$.

Expanding $\det(\lambda I - [T])$ gives
$$\lambda^3 - 3\lambda^2 + 3\lambda = \lambda(\lambda^2 - 3\lambda + 3).$$
Hence the eigenvalues are
$$\lambda_1 = 0, \qquad \lambda_2 = \frac{3 + i\sqrt{3}}{2}, \qquad \lambda_3 = \frac{3 - i\sqrt{3}}{2}.$$
