---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 20
question_label: "Post-test"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 76)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide post-test from the 19_5c deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Post-test. Tentukan benar atau salah setiap pernyataan berikut dan jelaskan.

1. Ruang vektor berdimensi tak hingga direntang oleh himpunan tak hingga banyak vektor-vektor. Contoh $C_{[a, b]}$, tidak mungkin himpunan berhingga menjadi basis.
2. $R^{2}$ adalah subruang dari $R^{3}$.
3. Jika dimensi $V$ adalah $n$ dan $S$ adalah himpunan yang merentang $V$ maka $S$ adalah basis $V$.
4. $V$ ruang vektor berdimensi $n$, $S$ adalah himpunan bagian dari $V$ yang terdiri dari $n+1$ vektor, maka $S$ memuat basis dari $V$.
5. SPL $A\mathbf{x} = \mathbf{b}$ konsisten jika dan hanya jika $\mathbf{b}$ adalah vektor dalam ruang kolom $A$.
6. Elemen nol pada ruang vektor adalah tunggal.
7. Negatif dari elemen adalah tunggal.
8. Himpunan semua vektor pada sumbu-$x$ merupakan subruang dari $R^{2}$.
9. Setiap ruang vektor adalah subruang.
10. Himpunan semua vektor pada garis $y = x$ membentuk subruang dari $R^{2}$.

## Hint

For each statement look for a definition or a counterexample. A spanning set need not be independent, and a subspace must be a subset closed under addition and scalar multiplication.

## Solution

1. **B (Benar).** In an infinite-dimensional space no finite set can span it, otherwise the space would be finite-dimensional by definition. Any basis (a maximal independent set) is therefore infinite, and $C_{[a, b]}$ with its supremum norm is an example of such a space. The spanning set may be larger than a basis, but it cannot be finite.
2. **S (Salah).** $R^{2} = \{(x, y)\}$ is not literally a subset of $R^{3} = \{(x, y, z)\}$. The set $\{(x, y, 0) : x, y \in \mathbb{R}\}$ is a subspace of $R^{3}$ isomorphic to $R^{2}$, but $R^{2}$ itself is not a subspace of $R^{3}$.
3. **S (Salah).** $S$ must also be linearly independent. For example $S = \{(1, 0), (0, 1), (1, 1)\}$ spans $R^{2}$ but is dependent, so it is not a basis.
4. **S (Salah).** Without assuming that $S$ spans $V$, a set of $n+1$ vectors can miss a basis. In $R^{2}$ the set $S = \{(1, 0), (2, 0), (3, 0)\}$ has three vectors but contains no basis, since all its elements lie on one line. If $S$ is assumed to span $V$, then it does contain a basis (a maximal independent subset).
5. **B (Benar).** $A\mathbf{x} = \mathbf{b}$ has a solution exactly when $\mathbf{b}$ is a linear combination of the columns of $A$, that is, $\mathbf{b} \in \operatorname{Coll}(A)$. This is the consistency theorem.
6. **B (Benar).** If $\mathbf{0}$ and $\mathbf{0}'$ are both zero elements, then $\mathbf{0} = \mathbf{0} + \mathbf{0}' = \mathbf{0}'$.
7. **B (Benar).** If $\mathbf{v} + \mathbf{w} = \mathbf{0} = \mathbf{v} + \mathbf{w}'$, adding $-\mathbf{v}$ (the additive inverse) to both sides gives $\mathbf{w} = \mathbf{w}'$.
8. **B (Benar).** The $x$-axis $\{(x, 0) : x \in \mathbb{R}\}$ contains $\mathbf{0}$, and is closed under addition and scalar multiplication: $(x, 0) + (y, 0) = (x + y, 0)$ and $k(x, 0) = (kx, 0)$.
9. **B (Benar), dengan catatan.** Every vector space $V$ is a subspace of itself, since $V \subseteq V$ and $V$ is closed under its operations. It is not a proper subspace.
10. **B (Benar).** The line $\{(t, t) : t \in \mathbb{R}\}$ contains $\mathbf{0}$ and is closed under addition and scalar multiplication: $(s, s) + (t, t) = (s + t, s + t)$ and $k(t, t) = (kt, kt)$.
