---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 46
question_label: "46"
language: "en"
topics:
  - "determinants"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

46. Use part (b) of Exercise 45 to prove:

(a) If $A$ is Hermitian, then $\det(A)$ is real.

(b) If $A$ is unitary, then $|\det(A)| = 1$.

## Hint

For (a) use $A^{*} = A$. For (b) use $AA^{*} = I$ and the multiplicativity of the determinant.

## Solution

(a) If $A$ is Hermitian then $A^{*} = A$, so by Exercise 45(b),
$$\det(A) = \det(A^{*}) = \overline{\det(A)}.$$
A complex number equal to its conjugate is real, so $\det(A)$ is real.

(b) If $A$ is unitary then $AA^{*} = I$. Taking determinants and using multiplicativity together with Exercise 45(b),
$$1 = \det(I) = \det(AA^{*}) = \det(A)\det(A^{*}) = \det(A)\overline{\det(A)} = |\det(A)|^2.$$
Hence $|\det(A)| = 1$.
