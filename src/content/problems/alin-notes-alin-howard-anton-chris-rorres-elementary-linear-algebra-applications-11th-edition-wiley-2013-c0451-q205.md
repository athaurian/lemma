---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q205"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex85"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q205.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
---

## Problem

15. Let $T: P_2 \to P_2$ be defined by
$$T(a_0 + a_1x + a_2x^2) = (5a_0 + 6a_1 + 2a_2) - (a_1 + 8a_2)x + (a_0 - 2a_2)x^2$$
(a) Find the eigenvalues of $T$.
(b) Find bases for the eigenspaces of $T$.

## Hint

Work with the matrix of $T$ relative to the standard basis $\{1, x, x^2\}$ and find its eigenvalues and eigenvectors. The eigenvalues of $T$ equal those of its matrix.

## Solution

(a) Relative to the standard basis $B = \{1, x, x^2\}$,
$$[T]_B = \begin{bmatrix} 5 & 6 & 2 \\ 0 & -1 & -8 \\ 1 & 0 & -2 \end{bmatrix},$$
since $T(1) = 5 + x^2$, $T(x) = 6 - x$ and $T(x^2) = 2 - 8x - 2x^2$. Expanding,
$$\det(\lambda I - [T]_B) = (\lambda - 3)^2(\lambda + 4),$$
so the eigenvalues of $T$ are $\lambda = 3$ and $\lambda = -4$.

(b) For $\lambda = 3$, solving $([T]_B - 3I)\mathbf{v} = 0$ gives $\mathbf{v} = t(5, -2, 1)$, so a basis for the eigenspace is
$$\{5 - 2x + x^2\}.$$
For $\lambda = -4$, solving $([T]_B + 4I)\mathbf{v} = 0$ gives $\mathbf{v} = t(-2, 8/3, 1)$, so a basis is
$$\{-6 + 8x + 3x^2\}.$$
