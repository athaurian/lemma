---
id: "alin-npc-lk-05-q21"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05-rhkd"
question_number: 4
question_label: "B4"
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK5/LK05_RHKD_Rev01_Nov2025.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan SPL homogen $A\boldsymbol{x} = \boldsymbol{0}$. Apa hubungan antara subruang-subruang berikut ini dalam hal orthogonalitas komplemen?

a. $Coll(A^{T})$ dan $Null(A)$. Berikan komentar Anda!

b. $Null(A^{T})$ dan $Coll(A)$. Berikan komentar Anda!

c. $Null(A)$ dan $Row(A)$. Berikan komentar Anda!

## Hint

Use the fundamental subspaces theorem: $Row(A)^{\perp} = Null(A)$ and $Coll(A)^{\perp} = Null(A^{T})$.

## Solution

Let $A$ be an $m \times n$ matrix.

**a.** $Coll(A^{T}) = Row(A)$ is a subspace of $\mathbb{R}^{n}$, and it is the orthogonal complement of $Null(A)$. Indeed,
$$x \in Null(A) \iff Ax = 0 \iff x \text{ is orthogonal to every row of } A \iff x \in Row(A)^{\perp}.$$
Hence $Row(A) \oplus Null(A) = \mathbb{R}^{n}$ and $\dim Row(A) + \dim Null(A) = n$.

**b.** $Null(A^{T})$ is the orthogonal complement of $Coll(A)$ in $\mathbb{R}^{m}$:
$$y \in Null(A^{T}) \iff A^{T}y = 0 \iff y^{T}A = 0 \iff y \text{ is orthogonal to every column of } A \iff y \in Coll(A)^{\perp}.$$
Hence $Coll(A) \oplus Null(A^{T}) = \mathbb{R}^{m}$.

**c.** $Null(A)$ and $Row(A)$ are orthogonal complements in $\mathbb{R}^{n}$, the same relation as in (a) read in the other direction: $Null(A)^{\perp} = Row(A)$ and $Row(A)^{\perp} = Null(A)$. In particular, the solutions of $A\boldsymbol{x} = 0$ are exactly the vectors orthogonal to the rows of $A$.
