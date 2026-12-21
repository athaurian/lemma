---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q81"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q81.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

15. Let $T : M_{22} \to M_{22}$ be the dilation operator with factor $k = 3$.
(a) Find $T\begin{bmatrix} 1 & 2 \\ -4 & 3 \end{bmatrix}$.
(b) Find the rank and nullity of $T$.

## Hint

A dilation multiplies every matrix by $k$. Its kernel is trivial for $k \ne 0$.

## Solution

(a) $T\begin{bmatrix} 1 & 2 \\ -4 & 3 \end{bmatrix} = 3\begin{bmatrix} 1 & 2 \\ -4 & 3 \end{bmatrix} = \begin{bmatrix} 3 & 6 \\ -12 & 9 \end{bmatrix}$.

(b) $T(A) = 3A$, so $T(A) = 0$ forces $A = 0$: $\operatorname{nullity}(T) = 0$. Since $M_{22}$ has dimension $4$, $\operatorname{rank}(T) = 4 - 0 = 4$. Equivalently, $T$ is invertible with inverse $T^{-1}(A) = \tfrac{1}{3}A$.
