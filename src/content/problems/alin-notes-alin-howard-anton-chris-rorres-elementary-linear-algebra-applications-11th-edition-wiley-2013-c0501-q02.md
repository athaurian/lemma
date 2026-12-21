---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 501 / book p. 487)"
rubric_files: []
has_diagram: false
---

## Problem

Find two nonzero $2 \times 2$ matrices (different from those in Exercise 1) that are not similar, and explain why they are not.

## Hint

Similar matrices share every similarity invariant: determinant, trace, rank, characteristic polynomial, eigenvalues.

## Solution

Take
$$A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}.$$
Both are nonzero, but $\operatorname{tr}(A) = 1$ and $\operatorname{tr}(B) = 0$. The trace is a similarity invariant, since $\operatorname{tr}(P^{-1}AP) = \operatorname{tr}((P^{-1}A)P) = \operatorname{tr}(P(P^{-1}A)) = \operatorname{tr}(A)$. Hence $A$ and $B$ cannot be similar. Equivalently, $A$ has eigenvalues $1, 0$ while $B$ has the single eigenvalue $0$ with multiplicity two.
