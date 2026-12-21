---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 30
question_label: "30"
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

(a) Prove that if $A$ and $B$ are similar matrices, then $A^2$ and $B^2$ are also similar.

(b) If $A^2$ and $B^2$ are similar, must $A$ and $B$ be similar? Explain.

## Hint

For (a) write $B = P^{-1}AP$ and square. For (b) look for a counterexample with nilpotent matrices of different rank.

## Solution

(a) If $B = P^{-1}AP$, then
$$B^2 = (P^{-1}AP)(P^{-1}AP) = P^{-1}A^2P,$$
so $A^2$ and $B^2$ are similar.

(b) No. Take
$$A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}.$$
Then $A^2 = B^2 = 0$, so $A^2$ and $B^2$ are similar, but $A$ and $B$ are not: $\operatorname{rank}(A) = 1$ while $\operatorname{rank}(B) = 0$, and rank is a similarity invariant.
