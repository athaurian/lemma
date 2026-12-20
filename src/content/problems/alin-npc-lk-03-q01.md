---
id: "alin-npc-lk-03-q01"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Ruang Vektor Umum (Dependensi Linear & Ruang Baris, Kolom, dan Null) & Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 1
question_label: "B1"
points: 3
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/LK/LK3/LK3_RVURHKD_Rev02_April2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jelaskan pengaruh operasi baris elementer terhadap ruang fundamental matriks $(\operatorname{Row}(A), \operatorname{Coll}(A), \operatorname{Null}(A))$!

## Hint

An elementary row operation is left multiplication by an invertible matrix. Decide for each space whether that multiplication changes its defining set.

## Solution

Let $E$ be an elementary matrix and let $A' = EA$ be the matrix obtained from $A$ by one elementary row operation. Every elementary matrix is invertible.

Row space: each row of $EA$ is a linear combination of the rows of $A$, so $\operatorname{Row}(A') \subseteq \operatorname{Row}(A)$. Because $E$ is invertible, $A = E^{-1}A'$ and the reverse inclusion is also true. Hence $\operatorname{Row}(A') = \operatorname{Row}(A)$: the row space does not change.

Null space: $A\mathbf{x} = \mathbf{0}$ if and only if $EA\mathbf{x} = \mathbf{0}$, because multiplying by $E$ or by $E^{-1}$ is reversible. Hence $\operatorname{Null}(A') = \operatorname{Null}(A)$: the null space does not change.

Column space: this space can change. For example $A = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ has column space $\operatorname{span}\{(1,0)\}$, while after swapping the two rows $A' = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$ has column space $\operatorname{span}\{(0,1)\}$.

What remains is the dimension: row operations preserve rank, so $\dim\operatorname{Row}(A)$, $\dim\operatorname{Coll}(A)$ and $\dim\operatorname{Null}(A)$ are all unchanged, even though $\operatorname{Coll}(A)$ itself need not be.
