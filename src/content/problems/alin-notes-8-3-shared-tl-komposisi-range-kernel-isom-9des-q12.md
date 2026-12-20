---
id: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.3 Komposisi, Range Kernel, Isomorfisma"
paper_slug: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des"
question_number: 12
question_label: "Contoh 12 (Isomorfisma)"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.3 shared TL Komposisi, Range Kernel, Isom 9Des.pdf (p. 39)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide reuses the number Contoh 12, already used for the identity transformation on p. 26. The label here records both."
---

## Problem

Contoh 12: Isomorfisma

$T : M_{2\times3} \to R^6$, didefinisikan $T\begin{pmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{pmatrix} = (a_1, a_2, a_3, b_1, b_2, b_3)$

Tunjukkan bahwa $T$ adalah isomorfisma.

## Hint

Check the three parts of a linear bijection: linearity, kernel equal to $\{0\}$, and surjectivity onto $R^6$. Counting dimensions is a shortcut for the last two.

## Solution

$T$ is linear, because matrix addition and scalar multiplication act entrywise and so do addition and scaling of the 6-tuples.

One-to-one: if $T(A) = (0, 0, 0, 0, 0, 0)$, every entry of $A$ is zero, so $A = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ and $\operatorname{Ker}(T) = \{0\}$.

Onto: given any $(a_1, a_2, a_3, b_1, b_2, b_3) \in R^6$, it is the image of the matrix above.

Hence $T$ is a linear bijection, an isomorphism, with inverse $T^{-1}(a_1, a_2, a_3, b_1, b_2, b_3) = \begin{pmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{pmatrix}$. This shows the printed conclusion that $M_{2\times3}$ is isomorphic to $R^6$, consistent with $\dim(M_{2\times3}) = 6 = \dim(R^6)$.
