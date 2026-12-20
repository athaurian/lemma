---
id: "alin-npc-lk-02-q08"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks, Determinan, Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012, Genap 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-genap"
question_number: 8
question_label: "B8"
points: 5
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK2/LK2_AljabarMatriks_Determinan_VektorBidangRuang_RVU_Rev03_Maret2026.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan suatu subset S dari ruang vektor V.

a. (2 poin) Jelaskan prosedur untuk menentukan apakah S merupakan subruang dari V.
b. (2 poin) Jelaskan mengapa kita tidak perlu membuktikan seluruh aksioma ruang vektor untuk menyimpulkan hal tersebut.
c. (1 poin) Berikan tiga contoh subruang dari $M^{2×2}$, selain $\{\mathbf{0}\}$ dan $M^{2×2}$

## Hint

A subset needs only three checks: it contains the zero vector, and it is closed under addition and under scalar multiplication. The remaining axioms are inherited from the ambient space.

## Solution

a. Procedure to test whether $S \subseteq V$ is a subspace:
1. Check that $S$ is nonempty, usually by showing $0 \in S$.
2. Check closure under addition: for arbitrary $u, v \in S$, show $u + v \in S$.
3. Check closure under scalar multiplication: for arbitrary $u \in S$ and $k \in \mathbb{R}$, show $ku \in S$.
If all three hold, $S$ is a subspace. If one fails, give a counterexample.

b. All the other vector space axioms (commutativity, associativity, distributivity, existence of $0$ and additive inverses, $1u = u$) are universal statements that already hold for every element of $V$, and $S \subseteq V$, so they hold automatically for elements of $S$. The only things that can fail for a subset are that the operations stay inside $S$ (closure) and that $S$ has the zero vector, which is why those are the only checks needed.

c. Three subspaces of $M_{2 \times 2}$ other than $\{\mathbf{0}\}$ and $M_{2 \times 2}$:
- The diagonal matrices $\left\{ \begin{bmatrix} a & 0 \\ 0 & d \end{bmatrix} : a, d \in \mathbb{R} \right\}$.
- The symmetric matrices $\{ M : M^T = M \}$.
- The matrices with trace zero $\{ M : \operatorname{tr}(M) = 0 \}$.
Each contains $0$ and is closed under addition and scalar multiplication.
