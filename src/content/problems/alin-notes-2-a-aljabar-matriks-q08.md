---
id: "alin-notes-2-a-aljabar-matriks-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.a Aljabar Matriks"
paper_slug: "alin-notes-2-a-aljabar-matriks"
question_number: 8
question_label: "B/S"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: ["S", "B", "S", "B", "S"]
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.a Aljabar Matriks.pdf (p. 33)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan

B/S

Jika S, jelaskan alasan/counter example. Jika B buktikan/tunjukkan

1. $AB = 0$, maka $A = 0$ atau $B = 0$
2. $((AB)^T)^2 = ((AB)^2)^T$
3. $(A+B)^2 = A^2 + 2AB + B^2$
4. $A(B+C) = AB + AC$
5. $AB = AC \implies B = C$ hukum pencoretan

## Hint

For a true statement, prove it from the definitions. For a false one, one counterexample is enough. Look out for missing hypotheses such as commutativity or invertibility.

## Solution

1. Salah. Take $A = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 4 & 5 \end{bmatrix}$. Then $AB = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O$, but $A \neq O$ and $B \neq O$.

2. Benar. Since $(AB)^T = B^T A^T$, both sides equal $B^T A^T B^T A^T$:
   $$((AB)^T)^2 = (B^T A^T)(B^T A^T), \qquad ((AB)^2)^T = (ABAB)^T = (AB)^T (AB)^T = B^T A^T B^T A^T.$$
   Both sides are the same product of four factors.

3. Salah. Expanding gives $(A+B)^2 = A^2 + AB + BA + B^2$, and $AB + BA$ need not equal $2AB$. Take $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$. Then $(A+B)^2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$, while $A^2 + 2AB + B^2 = \begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix}$.

4. Benar. For conforming matrices,
   $$(A(B+C))_{ij} = \sum_s a_{is}(b_{sj} + c_{sj}) = \sum_s a_{is} b_{sj} + \sum_s a_{is} c_{sj} = (AB)_{ij} + (AC)_{ij}.$$
   This is exactly the entry of $AB + AC$, so the identity holds.

5. Salah. Take $A = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 0 \\ 4 & 5 \end{bmatrix}$, and $C = \begin{bmatrix} 0 & 0 \\ 10 & 2 \end{bmatrix}$. Then $AB = AC = O$, but $B \neq C$. The cancellation law needs $A$ to be invertible, which is not assumed here.
