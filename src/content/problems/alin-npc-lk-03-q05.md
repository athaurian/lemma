---
id: "alin-npc-lk-03-q05"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Ruang Vektor Umum (Dependensi Linear & Ruang Baris, Kolom, dan Null) & Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 5
question_label: "B5"
points: 9
language: "id"
topics:
  - "vector-spaces"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/LK/LK3/LK3_RVURHKD_Rev02_April2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan SPL homogen $Ax = 0$. Apa hubungan antara subruang-subruang berikut ini dalam hal ortogonalitas komplemen?

a. (3 poin) $\operatorname{Coll}(A^T)$ dan $\operatorname{Null}(A)$. Berikan komentar Anda!

b. (3 poin) $\operatorname{Null}(A^T)$ dan $\operatorname{Coll}(A)$. Berikan komentar Anda!

c. (3 poin) $\operatorname{Null}(A)$ dan $\operatorname{Row}(A)$. Berikan komentar Anda!

## Hint

Start from the identity $\operatorname{Null}(A) = \operatorname{Row}(A)^{\perp}$ and remember that $\operatorname{Row}(A) = \operatorname{Coll}(A^T)$.

## Solution

Let $A$ be an $m \times n$ matrix. The key fact is that the null space of $A$ is the orthogonal complement of its row space:

$$\operatorname{Null}(A) = \operatorname{Row}(A)^{\perp}.$$

First, $A\mathbf{x} = \mathbf{0}$ says that every row of $A$ is orthogonal to $\mathbf{x}$, which gives $\operatorname{Null}(A) \subseteq \operatorname{Row}(A)^{\perp}$. In the other direction, a vector orthogonal to every row satisfies $A\mathbf{x} = \mathbf{0}$. The two spaces also have complementary dimensions, because $\dim\operatorname{Row}(A) + \dim\operatorname{Null}(A) = \operatorname{rank}(A) + (n - \operatorname{rank}(A)) = n$. Hence they are orthogonal complements and $\mathbb{R}^n = \operatorname{Row}(A) \oplus \operatorname{Null}(A)$.

a. $\operatorname{Coll}(A^T) = \operatorname{Row}(A)$, so this pair is exactly the pair in the key fact. They are orthogonal complements of each other in $\mathbb{R}^n$: $\operatorname{Coll}(A^T) = \operatorname{Null}(A)^{\perp}$ and $\operatorname{Null}(A) = \operatorname{Coll}(A^T)^{\perp}$.

b. Apply the same fact to $A^T$, whose null space is a subspace of $\mathbb{R}^m$ and whose row space is $\operatorname{Coll}(A)$:

$$\operatorname{Null}(A^T) = \operatorname{Row}(A^T)^{\perp} = \operatorname{Coll}(A)^{\perp}.$$

So $\operatorname{Null}(A^T)$ and $\operatorname{Coll}(A)$ are orthogonal complements in $\mathbb{R}^m$, and $\mathbb{R}^m = \operatorname{Coll}(A) \oplus \operatorname{Null}(A^T)$.

c. This is the key fact again: $\operatorname{Null}(A) = \operatorname{Row}(A)^{\perp}$, so the two subspaces are orthogonal complements in $\mathbb{R}^n$. Part a is the same statement written with $\operatorname{Coll}(A^T)$ instead of $\operatorname{Row}(A)$.

In short, all three pairs are orthogonal-complement pairs, and the differences are only in which ambient space ($\mathbb{R}^n$ or $\mathbb{R}^m$) the pair sits.
