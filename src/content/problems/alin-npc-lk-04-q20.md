---
id: "alin-npc-lk-04-q20"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-gasal"
question_number: 20
question_label: "B5"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK4 (tidak wajib dikumpulkan)/LK04_VektorRVU_Rev01_Okt2025.pdf (p. 3-4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jawablah pertanyaan berikut:

a. Jelaskan apa yang dimaksud dengan ruang vektor. Apa saja syarat yang harus dipenuhi agar suatu himpunan vektor merupakan ruang vektor atas $\mathbb{R}$?

b. Jelaskan apa yang dimaksud dengan subruang. Apa hubungan antara subruang dengan ruang vektor?

c. Jika diketahui $V$ merupakan sebuah ruang vektor, definisikan subruang $W$ dari $V$.

## Hint

A vector space is a set with two operations satisfying ten axioms. A subspace is a subset that is itself a vector space with the same operations.

## Solution

a. A **vector space over $\mathbb{R}$** is a set $V$ together with two operations, vector addition $+$ and scalar multiplication $\cdot$, that satisfy the following axioms for all $\mathbf{u}, \mathbf{v}, \mathbf{w} \in V$ and $k, l \in \mathbb{R}$:

1. Closure under addition: $\mathbf{u} + \mathbf{v} \in V$.
2. Commutativity: $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$.
3. Associativity of addition: $(\mathbf{u} + \mathbf{v}) + \mathbf{w} = \mathbf{u} + (\mathbf{v} + \mathbf{w})$.
4. Zero vector: there is $\mathbf{0} \in V$ with $\mathbf{u} + \mathbf{0} = \mathbf{u}$.
5. Additive inverse: for each $\mathbf{u}$ there is $-\mathbf{u} \in V$ with $\mathbf{u} + (-\mathbf{u}) = \mathbf{0}$.
6. Closure under scalar multiplication: $k\mathbf{u} \in V$.
7. Distributivity over vector addition: $k(\mathbf{u} + \mathbf{v}) = k\mathbf{u} + k\mathbf{v}$.
8. Distributivity over scalar addition: $(k + l)\mathbf{u} = k\mathbf{u} + l\mathbf{u}$.
9. Associativity of scalars: $k(l\mathbf{u}) = (kl)\mathbf{u}$.
10. Unit scalar: $1\mathbf{u} = \mathbf{u}$.

b. A **subspace** is a subset $W$ of a vector space $V$ that is itself a vector space under the same addition and scalar multiplication as $V$. The relationship is: every subspace is a vector space in its own right, obtained by restricting the operations of $V$ to $W$, and every vector space is a subspace of itself. The trivial subspaces of $V$ are $\{\mathbf{0}\}$ and $V$.

c. Formally, if $V$ is a vector space over $\mathbb{R}$ and $W \subseteq V$, then $W$ is a **subspace of $V$** if $W$ is nonempty and closed under addition and scalar multiplication, that is:

- For all $\mathbf{u}, \mathbf{v} \in W$, the sum $\mathbf{u} + \mathbf{v} \in W$.
- For all $\mathbf{u} \in W$ and $k \in \mathbb{R}$, the multiple $k\mathbf{u} \in W$.

Equivalently, $W$ is a subspace of $V$ if $W$ satisfies all ten vector space axioms with the operations inherited from $V$. Taking $k = 0$ shows $\mathbf{0} \in W$, and taking $k = -1$ gives the additive inverse.
