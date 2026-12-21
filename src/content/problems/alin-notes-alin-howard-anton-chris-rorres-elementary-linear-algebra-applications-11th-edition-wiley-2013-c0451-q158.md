---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q158"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q158.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

19. Let $T : P_2 \to M_{22}$ be the mapping
$$T(p) = T(p(x)) = \begin{bmatrix} p(0) & p(1) \\ p(1) & p(0) \end{bmatrix}$$
Is this an isomorphism? Justify your answer.

## Hint

Compute the kernel from the conditions $p(0) = 0$ and $p(1) = 0$. Also compare dimensions.

## Solution

No, it is not an isomorphism.

It is linear, since evaluation at a point is linear and the entries are evaluations of $p$. But it is not one-to-one: for $p(x) = x(x - 1) = x^2 - x$ we have $p(0) = p(1) = 0$, so
$$T(p) = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$$
with $p \ne 0$. Hence $\ker(T) = \operatorname{span}\{x^2 - x\}$.

It is also not onto. Every matrix in the range has equal off-diagonal entries and equal diagonal entries, so the range is contained in the $3$-dimensional space of symmetric matrices, while $\dim(M_{22}) = 4 > 3 = \dim(P_2)$.
