---
id: "alin-npc-lk-04-q23"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-gasal"
question_number: 23
question_label: "B8"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK4 (tidak wajib dikumpulkan)/LK04_VektorRVU_Rev01_Okt2025.pdf (p. 6-7)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jawablah pertanyaan-pertanyaan berikut:

a. Apakah $\mathbb{R}^{2}$ subruang dari $\mathbb{R}^{3}$? Berikan komentar Anda.

b. Apakah $P^{2}$ subruang dari $P^{3}$? Berikan komentar Anda.

c. Apakah $\mathbb{R}$ subruang dari $P^{4}$? Berikan komentar Anda.

d. Apakah $I^{3 \times 3}$ (himpunan matriks berukuran $3 \times 3$ yang invertible) subruang dari $M^{3 \times 3}$? Berikan komentar Anda

## Hint

Subspace first requires being a subset. Compare element types, and test the zero matrix for (d).

## Solution

a. **No, not literally.** Elements of $\mathbb{R}^{2}$ are ordered pairs $(x,y)$, while elements of $\mathbb{R}^{3}$ are ordered triples $(x,y,z)$, so $\mathbb{R}^{2} \nsubseteq \mathbb{R}^{3}$ and it cannot be a subspace of $\mathbb{R}^{3}$. Comment: the set $\{(x,y,0) : x,y \in \mathbb{R}\}$ is a subspace of $\mathbb{R}^{3}$ that is isomorphic to $\mathbb{R}^{2}$ and is usually identified with the $xy$-plane, but that identification is an isomorphism, not an inclusion of the original space.

b. **Yes.** $P^{2}$ is the set of polynomials of degree at most $2$, and every such polynomial has degree at most $3$, so $P^{2} \subseteq P^{3}$. The zero polynomial is in $P^{2}$, and the sum of two polynomials of degree at most $2$, as well as any scalar multiple, still has degree at most $2$. Hence $P^{2}$ is a subspace of $P^{3}$.

c. **Yes, under the natural identification.** Strictly, real numbers are not polynomials, but each $c \in \mathbb{R}$ is identified with the constant polynomial $c + 0x + 0x^{2} + 0x^{3} + 0x^{4}$. The set of constant polynomials is $\operatorname{span}\{1\}$, which contains $\mathbf{0}$ and is closed under addition and scalar multiplication, so it is a subspace of $P^{4}$. Without this identification the answer is no, since $\mathbb{R}$ is not a set of polynomials.

d. **No.** The set $I^{3 \times 3}$ of invertible matrices is not a subspace of $M^{3 \times 3}$. The zero matrix is not invertible, so it is not in $I^{3 \times 3}$. Also $I^{3 \times 3}$ is not closed under addition: $I_{3}$ and $-I_{3}$ are invertible, but $I_{3} + (-I_{3}) = \mathbf{0}$ is not. It is also not closed under scalar multiplication, since $0 \cdot I_{3} = \mathbf{0}$ is not invertible.
