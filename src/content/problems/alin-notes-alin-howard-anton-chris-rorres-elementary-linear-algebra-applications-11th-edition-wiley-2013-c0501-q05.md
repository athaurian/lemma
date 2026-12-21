---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 501 / book p. 487)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-21, find the determinant and the eigenvalues of the linear operator $T$.

$T : P_2 \to P_2$, where
$$T(p(x)) = p(x - 1)$$

## Hint

Use the standard basis $\{1, x, x^2\}$ and compute the images of the basis vectors.

## Solution

Relative to $\{1, x, x^2\}$,
$$T(1) = 1, \qquad T(x) = x - 1, \qquad T(x^2) = (x-1)^2 = x^2 - 2x + 1,$$
so
$$[T] = \begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{bmatrix}.$$
This matrix is upper triangular, hence $\det(T) = 1 \cdot 1 \cdot 1 = 1$ and its eigenvalues are the diagonal entries, $\lambda = 1$ with multiplicity three.
