---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 10
question_label: "Latihan 2.3"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide leaves the answer blank (\"Jawab: ....\") and only lists guiding questions, so the properties are derived here."
  - "Lecture slide exercise from the Panjang, Jarak, Sudut, Proyeksi deck. No official rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 2.3: sifat jarak antara dua vektor

Sebutkan semua sifat-sifat jarak antara dua vektor.

Jawab: ....

Catatan
- Apakah jarak vektor bisa bernilai negatif?
- Apakah jarak dari $\mathbf{a}$ ke $\mathbf{b}$ sama dengan jarak $\mathbf{b}$ ke $\mathbf{a}$?
- Apakah jarak $\mathbf{a}$ ke $\mathbf{c}$ sama dengan jarak dari $\mathbf{a}$ ke $\mathbf{b}$ ditambah jarak dari $\mathbf{c}$ ke $\mathbf{b}$?
- Jarak $\mathbf{a}$ ke $\mathbf{b}$ sama dengan 0, apa kesimpulannya?

## Hint

Start from $d(\mathbf{a}, \mathbf{b}) = \lVert \mathbf{a} - \mathbf{b} \rVert$ and use the defining properties of a norm.

## Solution

For $\mathbf{a}, \mathbf{b}, \mathbf{c}$ in an inner product space, $d(\mathbf{a}, \mathbf{b}) = \lVert \mathbf{a} - \mathbf{b} \rVert$ satisfies:

1. $d(\mathbf{a}, \mathbf{b}) \ge 0$ (nonnegativity).
2. $d(\mathbf{a}, \mathbf{b}) = 0$ if and only if $\mathbf{a} = \mathbf{b}$ (definiteness).
3. $d(\mathbf{a}, \mathbf{b}) = d(\mathbf{b}, \mathbf{a})$ (symmetry).
4. $d(\mathbf{a}, \mathbf{c}) \le d(\mathbf{a}, \mathbf{b}) + d(\mathbf{b}, \mathbf{c})$ (triangle inequality).

The notes are answered as follows.

- No, a distance is a norm and cannot be negative.
- Yes, by symmetry.
- Not always. The triangle inequality gives $d(\mathbf{a}, \mathbf{c}) \le d(\mathbf{a}, \mathbf{b}) + d(\mathbf{b}, \mathbf{c}) = d(\mathbf{a}, \mathbf{b}) + d(\mathbf{c}, \mathbf{b})$. Equality holds only in special cases, for example when $\mathbf{b}$ lies on the segment from $\mathbf{a}$ to $\mathbf{c}$.
- Then $\mathbf{a} = \mathbf{b}$, by definiteness.
