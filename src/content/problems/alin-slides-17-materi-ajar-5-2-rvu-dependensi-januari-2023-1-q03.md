---
id: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum: Dependensi Linier, Himpunan Perentang, Basis dan Dimensi (Materi Ajar 5_2, Jan 2023)"
paper_slug: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1"
question_number: 3
question_label: "Contoh himpunan perentang (1)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/17_Materi Ajar 5_2 RVU Dependensi Januari 2023 (1).pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the Ruang Vektor Umum (Materi Ajar 5_2) deck; the slide asks the question without printing an answer."
---

## Problem

Contoh himpunan perentang (1)

$$ S = \{(0, 0, 2), (0, 1, 0)\} $$

Span(S) adalah himpunan semua kombinasi linier vektor-vektor S, yaitu

$$ \operatorname{Span}(S) = \{(0, a, b) \mid a, b \in \mathbb{R}\}. $$

Contoh vektor di dalam dan di luar Span(S): $(0, 1, 7) \in \operatorname{Span}(S)$ dan $(1, 1, 7) \notin \operatorname{Span}(S)$.

Apakah Span(S) subruang $\mathbb{R}^3$?

## Hint

A subset $W$ of $\mathbb{R}^3$ is a subspace when it contains the zero vector and is closed under vector addition and scalar multiplication. Write a general element of $\operatorname{Span}(S)$ and test those three conditions.

## Solution

Yes. $\operatorname{Span}(S)$ consists of all vectors $c_1(0,0,2) + c_2(0,1,0) = (0, c_2, 2c_1)$, which is exactly the $yz$-plane $\{(0, a, b) \mid a, b \in \mathbb{R}\}$. Check the three subspace conditions:

- Zero vector: $(0, 0, 0) = 0(0, 0, 2) + 0(0, 1, 0)$ lies in $\operatorname{Span}(S)$.
- Closure under addition: $(0, a_1, b_1) + (0, a_2, b_2) = (0, a_1 + a_2, b_1 + b_2) \in \operatorname{Span}(S)$.
- Closure under scalar multiplication: $c(0, a, b) = (0, ca, cb) \in \operatorname{Span}(S)$.

Each result again has first coordinate $0$, so it belongs to $\operatorname{Span}(S)$. Hence $\operatorname{Span}(S)$ is a subspace of $\mathbb{R}^3$. This is also the general statement of Teorema 5.2 (page 18): $\operatorname{Span}(S)$ is the smallest subspace that contains $S$.

The printed examples are consistent: $(0, 1, 7) = 1(0, 1, 0) + \frac{7}{2}(0, 0, 2) \in \operatorname{Span}(S)$, while $(1, 1, 7)$ has first coordinate $1 \neq 0$ and is not in $\operatorname{Span}(S)$.
