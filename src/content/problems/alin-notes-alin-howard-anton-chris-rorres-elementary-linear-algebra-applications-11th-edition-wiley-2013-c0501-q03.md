---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 501 / book p. 487)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-21, find the determinant and the eigenvalues of the linear operator $T$.

$T : R^2 \to R^2$, where
$$T(x_1, x_2) = (3x_1 - 4x_2, -x_1 + 7x_2)$$

## Hint

The standard matrix of $T$ has columns $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$. Its determinant is the determinant of $T$, and its eigenvalues are the eigenvalues of $T$.

## Solution

The standard matrix is
$$[T] = \begin{bmatrix} 3 & -4 \\ -1 & 7 \end{bmatrix}.$$
Its determinant is $(3)(7) - (-4)(-1) = 21 - 4 = 17$, so $\det(T) = 17$.

The characteristic polynomial is
$$\det(\lambda I - [T]) = \lambda^2 - 10\lambda + 17,$$
using the trace $10$ and the determinant $17$. The quadratic formula gives the eigenvalues
$$\lambda = \frac{10 \pm \sqrt{100 - 68}}{2} = 5 \pm 2\sqrt{2}.$$
