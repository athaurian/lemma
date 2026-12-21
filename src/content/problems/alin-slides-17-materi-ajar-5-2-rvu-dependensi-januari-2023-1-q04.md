---
id: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum: Dependensi Linier, Himpunan Perentang, Basis dan Dimensi (Materi Ajar 5_2, Jan 2023)"
paper_slug: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1"
question_number: 4
question_label: "Contoh himpunan perentang (2)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/17_Materi Ajar 5_2 RVU Dependensi Januari 2023 (1).pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the Ruang Vektor Umum (Materi Ajar 5_2) deck; the slide prints Span(S) = R^3 as the answer."
---

## Problem

Contoh himpunan perentang (2)

$$ S = \{(0, 0, 2), (0, 1, 0), (4, 0, 0)\} $$

Span(S) adalah himpunan semua kombinasi linier vektor-vektor S.

Adakah vektor di $\mathbb{R}^3$ yang tidak dalam Span(S)?

## Hint

Can you produce the three standard unit vectors from $S$? If $(1,0,0)$, $(0,1,0)$, and $(0,0,1)$ all lie in $\operatorname{Span}(S)$, then so does every vector of $\mathbb{R}^3$.

## Solution

No. First note that the three vectors are linearly independent: if $c_1(0,0,2) + c_2(0,1,0) + c_3(4,0,0) = (4c_3, c_2, 2c_1) = (0,0,0)$, then $c_1 = c_2 = c_3 = 0$. Equivalently, the matrix with these vectors as columns has determinant $-8 \neq 0$. Three independent vectors in $\mathbb{R}^3$ span $\mathbb{R}^3$, so $\operatorname{Span}(S) = \mathbb{R}^3$.

Concretely, $(1, 0, 0) = \frac{1}{4}(4, 0, 0)$, $(0, 1, 0) = (0, 1, 0)$, and $(0, 0, 1) = \frac{1}{2}(0, 0, 2)$ all lie in $\operatorname{Span}(S)$, hence

$$ (a, b, c) = a(1, 0, 0) + b(0, 1, 0) + c(0, 0, 1) \in \operatorname{Span}(S) $$

for every $(a, b, c) \in \mathbb{R}^3$. The slide prints exactly this conclusion, $\operatorname{Span}(S) = \mathbb{R}^3 = \{(a, b, c) \mid a, b, c \in \mathbb{R}\}$, and its examples $(0,1,7)$ and $(1,1,7)$ are both in $\operatorname{Span}(S)$.
