---
id: "alin-npc-lk-02-q07"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks, Determinan, Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012, Genap 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-genap"
question_number: 7
question_label: "B7"
points: 6
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK2/LK2_AljabarMatriks_Determinan_VektorBidangRuang_RVU_Rev03_Maret2026.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Jawablah pertanyaan-pertanyaan berikut!

a. (2 poin) Jelaskan apa yang dimaksud dengan ruang vektor. Apa saja syarat yang harus dipenuhi agar suatu himpunan merupakan ruang vektor atas R?
b. (2 poin) Jelaskan apa yang dimaksud dengan subruang. Apa hubungan antara subruang dengan ruang vektor?
c. (2 poin) Jika diketahui V merupakan sebuah ruang vektor, definisikan subruang W dari V.

## Hint

List the axioms of a vector space over $\mathbb{R}$, then note that a subspace only needs to be a subset that is itself a vector space with the same operations.

## Solution

a. A vector space over $\mathbb{R}$ is a set $V$ equipped with addition and scalar multiplication satisfying:
1. $u + v \in V$ (closure under addition).
2. $u + v = v + u$ (commutativity).
3. $(u + v) + w = u + (v + w)$ (associativity of addition).
4. There is a zero vector $0 \in V$ with $u + 0 = u$.
5. Every $u$ has an additive inverse $-u$ with $u + (-u) = 0$.
6. $ku \in V$ for every scalar $k \in \mathbb{R}$ (closure under scalar multiplication).
7. $k(u + v) = ku + kv$ (distributivity over vector addition).
8. $(k + m)u = ku + mu$ (distributivity over scalar addition).
9. $k(mu) = (km)u$ (compatibility of scalars).
10. $1u = u$ (unit scalar).

b. A subspace is a subset $W$ of a vector space $V$ that is itself a vector space under the operations inherited from $V$. The relationship: every subspace is a vector space in its own right, and every vector space $V$ has at least the trivial subspaces $\{0\}$ and $V$.

c. For a vector space $V$, a subset $W \subseteq V$ is a subspace of $V$ when $W$ is nonempty and closed under addition and scalar multiplication, that is $u + v \in W$ and $ku \in W$ for all $u, v \in W$ and $k \in \mathbb{R}$. Equivalently, $0 \in W$ and every linear combination of elements of $W$ stays in $W$.
