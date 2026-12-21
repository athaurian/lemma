---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 18
question_label: "Rank dan nulitas matriks persegi (isilah tabel)"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 64-67)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide fill-in exercise from the 19_5c deck. No rubric or answer key exists."
  - "Page 64 prints items 5-9 as blank lines, so only the printed items 1-4 of that list are covered."
  - "Academic year and term are not printed on the slides."
---

## Problem

Lengkapi sifat matriks persegi $A_{n \times n}$.

a. Jika $A$ mempunyai inverse:

1. $A$ mempunyai inverse
2. $\operatorname{Coll}(A) = \ldots$
3. $\operatorname{Row}(A) = \ldots$
4. $\operatorname{Null}(A) = \ldots$

b. Jika $A$ TIDAK mempunyai inverse, bagaimana $\operatorname{Coll}(A)$, $\operatorname{Row}(A)$ dan $\operatorname{Null}(A)$?

c. Isilah tabel untuk $A_{n \times n}$ yang mempunyai inverse:

| No | Lengkapi |
| --- | --- |
| 1 | $\det(A)$ ......... |
| 2 | $A$ dapat dinyatakan sebagai .... |
| 3 | $EBT(A)$ .... |
| 4 | Himpunan baris-baris $A$ ..... dan ..... |
| 5 | Himpunan kolom-kolom $A$ ..... dan ..... |
| 6 | Solusi SPL $A\mathbf{x} = \mathbf{b}$ .... |
| 7 | Solusi $A\mathbf{x} = 0$ ... |
| 8 | $\operatorname{Nulitas}(A)$ .... |
| 9 | $\operatorname{Rank}(A)$ ... |
| 10 | $\operatorname{Coll}(A)$ ... |
| 11 | $\operatorname{Row}(A)$ ... |

d. Jika $A^{-1}$ tidak ada, lengkapi: $\det(A) = \ldots$, $EBT(A)$ $\ldots$, $\operatorname{Row}(A)$ $\ldots$

## Hint

For an invertible $n \times n$ matrix the reduced echelon form is $I_n$, so every statement that says "full rank" or "spans everything" applies. For a singular matrix, at least one row of the reduced form is zero.

## Solution

**a.** If $A_{n \times n}$ has an inverse, then

2. $\operatorname{Coll}(A) = \mathbb{R}^{n}$
3. $\operatorname{Row}(A) = \mathbb{R}^{n}$
4. $\operatorname{Null}(A) = \{\mathbf{0}\}$

because the $n$ columns (and rows) are independent in $\mathbb{R}^{n}$, and $A\mathbf{x} = \mathbf{0}$ forces $\mathbf{x} = A^{-1}\mathbf{0} = \mathbf{0}$.

**b.** If $A$ has no inverse, let $r = \operatorname{rank}(A) < n$. Then $\operatorname{Coll}(A)$ and $\operatorname{Row}(A)$ are proper subspaces of $\mathbb{R}^{n}$ of dimension $r$, and $\operatorname{Null}(A) \neq \{\mathbf{0}\}$ with dimension $n - r \ge 1$. Example: $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ has $\operatorname{Row}(A) = \operatorname{Coll}(A) = \operatorname{span}\{(1, 0)\}$ and $\operatorname{Null}(A) = \operatorname{span}\{(0, 1)\}$.

**c.**

| No | Jawaban |
| --- | --- |
| 1 | $\det(A) \neq 0$ |
| 2 | hasil kali matriks-matriks elementer |
| 3 | $EBT(A) = I_n$ |
| 4 | bebas linear dan merentang $\mathbb{R}^{n}$ |
| 5 | bebas linear dan merentang $\mathbb{R}^{n}$ |
| 6 | tunggal untuk setiap $\mathbf{b}$, yaitu $\mathbf{x} = A^{-1}\mathbf{b}$ |
| 7 | hanyalah solusi trivial $\mathbf{x} = \mathbf{0}$ |
| 8 | $0$ |
| 9 | $n$ |
| 10 | $\mathbb{R}^{n}$ |
| 11 | $\mathbb{R}^{n}$ |

**d.** If $A^{-1}$ does not exist, then $\det(A) = 0$, $EBT(A)$ has at least one zero row (so $EBT(A) \neq I_n$), and $\operatorname{Row}(A) \neq \mathbb{R}^{n}$ since $\dim \operatorname{Row}(A) = r < n$.
