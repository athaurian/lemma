---
id: "alin-notes-materi-ajar-5-2b-himpunan-perentang-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2b Himpunan Perentang"
paper_slug: "alin-notes-materi-ajar-5-2b-himpunan-perentang"
question_number: 3
question_label: "Contoh himpunan perentang (3)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2b-himpunan-perentang-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2b himpunan perentang.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh himpunan perentang (3)

**1.** $S = \{(0, 0, 2), (0, 1, 0)\}$

$\operatorname{Span}(S)$ adalah himpunan semua kombinasi linier vektor-vektor $S$.

**2.** $P = \{(0, 11, 1), (0, 0, 3)\}$

$\operatorname{Span}(P)$

**3.** $T = \{(0, 0, 2), (0, 1, 0), (0, 1, 2)\}$

$\operatorname{Span}(T)$

$\operatorname{Span}(P) = \operatorname{Span}(T) = \operatorname{Span}(S) = \{(0, a, b) \mid a, b \in \mathbb{R}\}$ subruang dari $\mathbb{R}^3$

Himpunan berbeda merentang subruang yang sama.

## Hint

Compute each span coordinate by coordinate. If one set lies inside the span of another, the two spans coincide.

## Solution

For $S$: $p(0,0,2) + q(0,1,0) = (0,q,2p)$, which gives $\operatorname{Span}(S) = \{(0,a,b) \mid a,b \in \mathbb{R}\}$.

For $P$: $\alpha(0,11,1) + \beta(0,0,3) = (0, 11\alpha, \alpha+3\beta)$. Given $(0,a,b)$, take $\alpha = \frac{a}{11}$ and $\beta = \frac{b - a/11}{3}$, and every vector of the plane is attained, so $\operatorname{Span}(P) = \{(0,a,b) \mid a,b \in \mathbb{R}\}$ as well.

For $T$: $\alpha(0,0,2) + \beta(0,1,0) + \gamma(0,1,2) = (0, \beta+\gamma, 2\alpha+2\gamma)$. Given $(0,a,b)$, take $\alpha = \frac{b}{2}$, $\gamma = 0$, $\beta = a$, and $\operatorname{Span}(T) = \{(0,a,b) \mid a,b \in \mathbb{R}\}$ too.

All three spans equal the plane $x = 0$. The reason is visible on the slide: $(0,1,2) = \frac{1}{11}(0,11,1) + \frac{2 - 1/11}{3}(0,0,3)$ is already in $\operatorname{Span}(P)$, and a subspace is closed under addition and scalar multiplication, which means adjoining it to $P$ changes nothing. The slide notes "jika dihapus, masih anggota span (P)" next to $(0,1,2)$ and "karena subruang bersifat tertutup terhadap penjumlahan dan perkalian skalar".
