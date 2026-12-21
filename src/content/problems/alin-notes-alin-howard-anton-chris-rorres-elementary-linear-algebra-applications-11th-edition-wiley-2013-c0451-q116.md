---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q116.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_1 : M_{22} \to \mathbb{R}$ and $T_2 : M_{22} \to M_{22}$ be the linear transformations given by $T_1(A) = \operatorname{tr}(A)$ and $T_2(A) = A^T$.

(a) Find $(T_1 \circ T_2)(A)$, where $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$.

(b) Can you find $(T_2 \circ T_1)(A)$? Explain.

## Hint

In part (a) compute $T_2$ first, then apply the trace. For part (b) check the codomain of $T_1$ against the domain of $T_2$.

## Solution

(a) $(T_1 \circ T_2)(A) = T_1(A^T) = \operatorname{tr}(A^T) = \operatorname{tr}(A) = a + d$.

(b) No. $T_1(A) = \operatorname{tr}(A)$ is a real number, while $T_2$ is only defined on $2 \times 2$ matrices, so $T_2(T_1(A))$ is undefined. The composition $T_2 \circ T_1$ does not exist.
