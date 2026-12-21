---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 8
question_label: "Jawablah dan jelaskan"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 28)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide true/false exercise from the 19_5c deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Jawablah dan jelaskan:

1. B/S ruang kolom **pasti** berubah oleh OBE.
2. B/S ruang kolom **dapat** berubah oleh OBE.
3. B/S ruang baris **dapat** berubah oleh OBE.
4. B/S ruang baris **pasti tidak** berubah oleh OBE.
5. B/S ruang null(A) **bisa** berubah oleh OBE.
6. B/S ruang null(A) **tidak** berubah oleh OBE.

## Hint

An elementary row operation replaces $A$ by $EA$ with $E$ invertible. Use $E^{-1}$ to compare the solution sets of $A\mathbf{x} = \mathbf{0}$ and $EA\mathbf{x} = \mathbf{0}$, and remember that each row of $EA$ is a linear combination of the rows of $A$.

## Solution

Let $B = EA$ be obtained from $A$ by one elementary row operation. The elementary matrix $E$ is invertible, and every row of $B$ is a linear combination of the rows of $A$.

**Row space is invariant.** Since $B = EA$, $\operatorname{Row}(B) \subseteq \operatorname{Row}(A)$. Conversely $A = E^{-1}B$, so $\operatorname{Row}(A) \subseteq \operatorname{Row}(B)$. Hence $\operatorname{Row}(A) = \operatorname{Row}(B)$.

**Null space is invariant.** If $A\mathbf{x} = \mathbf{0}$, then $B\mathbf{x} = EA\mathbf{x} = \mathbf{0}$. If $B\mathbf{x} = \mathbf{0}$, then $A\mathbf{x} = E^{-1}B\mathbf{x} = \mathbf{0}$. Hence $\operatorname{Null}(A) = \operatorname{Null}(B)$.

**Column space can change, but need not.** Since $\operatorname{Coll}(A) = \operatorname{Row}(A^{T})$ and a row operation on $A$ acts as a column operation on $A^{T}$, there is no reason for it to be preserved. It is not always changed: for $A = I_2$, the operation $R_1 \leftarrow R_1 + R_2$ gives $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$, whose column space is still $\mathbb{R}^{2}$. It can change: in the previous problem $\operatorname{Coll}(A_1) = \{(a, b, 0)\}$ but $\operatorname{Coll}(A_2) = \{(a, 0, b)\}$ for row-equivalent $A_1, A_2$.

**Answers.**

1. **S (Salah).** "Pasti" is too strong: the example $I_2 \to \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ keeps the column space $\mathbb{R}^{2}$.
2. **B (Benar).** $\operatorname{Coll}(A_1) \neq \operatorname{Coll}(A_2)$ in the previous problem.
3. **S (Salah).** The row space never changes.
4. **B (Benar).** $\operatorname{Row}(A) = \operatorname{Row}(EA)$ for every elementary matrix $E$.
5. **S (Salah).** The null space never changes.
6. **B (Benar).** $\operatorname{Null}(A) = \operatorname{Null}(EA)$.
