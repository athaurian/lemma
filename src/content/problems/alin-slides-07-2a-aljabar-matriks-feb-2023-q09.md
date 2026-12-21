---
id: "alin-slides-07-2a-aljabar-matriks-feb-2023-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian a) (Feb 2023)"
paper_slug: "alin-slides-07-2a-aljabar-matriks-feb-2023"
question_number: 9
question_label: "Latihan"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/07_2a Aljabar Matriks Feb 2023.pptx (slide 33)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The five statements share one B/S instruction, so they are kept in one multi-part entry."
---

## Problem

Latihan: B/S. Jika S, jelaskan alasan/counter example. Jika B buktikan/tunjukkan.

1. $AB = O$, maka $A = O$ atau $B = O$.
2. $((AB)^T)^2 = ((AB)^2)^T$.
3. $(A+B)^2 = A^2 + 2AB + B^2$.
4. $A(B+C) = AB + AC$.
5. $AB = AC \Rightarrow B = C$ (hukum pencoretan).

## Hint

For a claim that is false, one counterexample is enough. For a claim that is true, expand both sides with the distributive laws and watch whether the matrices commute.

## Solution

1. Salah. Counterexample: $A = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 4 & 5 \end{bmatrix}$ are both nonzero, but $AB = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$.

2. Benar. For any square $X$, $(X^T)^2 = X^T X^T = (XX)^T = (X^2)^T$, using $(XY)^T = Y^T X^T$. Take $X = AB$.

3. Salah. $(A+B)^2 = (A+B)(A+B) = A^2 + AB + BA + B^2$, which equals $A^2 + 2AB + B^2$ only when $AB = BA$. Counterexample: $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$ give $(A+B)^2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ but $A^2 + 2AB + B^2 = \begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix}$.

4. Benar. Entrywise, $(A(B+C))_{ij} = \sum_k a_{ik}(b_{kj} + c_{kj}) = \sum_k a_{ik}b_{kj} + \sum_k a_{ik}c_{kj} = (AB)_{ij} + (AC)_{ij}$, provided the orders match.

5. Salah. Counterexample: $A = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 0 \\ 4 & 5 \end{bmatrix}$, and $C = \begin{bmatrix} 0 & 0 \\ 10 & 2 \end{bmatrix}$ give $AB = AC = O$, but $B \ne C$.
