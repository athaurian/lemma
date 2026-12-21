---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 501 / book p. 487)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T : P_4 \to P_4$ be the linear operator given by the formula
$$T(p(x)) = p(2x + 1).$$

(a) Find a matrix for $T$ relative to some convenient basis, and then use it to find the rank and nullity of $T$.

(b) Use the result in part (a) to determine whether $T$ is one-to-one.

## Hint

The standard basis $\{1, x, x^2, x^3, x^4\}$ is convenient because $T(x^k) = (2x+1)^k$. The matrix is triangular, so its rank and nullity are immediate.

## Solution

(a) Relative to $\{1, x, x^2, x^3, x^4\}$,
$$T(1) = 1, \quad T(x) = 1 + 2x, \quad T(x^2) = 1 + 4x + 4x^2,$$
$$T(x^3) = 1 + 6x + 12x^2 + 8x^3, \quad T(x^4) = 1 + 8x + 24x^2 + 32x^3 + 16x^4.$$
Thus
$$[T] = \begin{bmatrix} 1 & 1 & 1 & 1 & 1 \\ 0 & 2 & 4 & 6 & 8 \\ 0 & 0 & 4 & 12 & 24 \\ 0 & 0 & 0 & 8 & 32 \\ 0 & 0 & 0 & 0 & 16 \end{bmatrix}.$$
The matrix is upper triangular with nonzero diagonal entries, so its rank is $5$ and its nullity is $5 - 5 = 0$.

(b) Since the nullity is $0$, $T$ is one-to-one. Because $T$ is an operator on the 5-dimensional space $P_4$, it is also onto and hence invertible.
