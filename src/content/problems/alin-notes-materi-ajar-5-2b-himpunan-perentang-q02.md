---
id: "alin-notes-materi-ajar-5-2b-himpunan-perentang-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2b Himpunan Perentang"
paper_slug: "alin-notes-materi-ajar-5-2b-himpunan-perentang"
question_number: 2
question_label: "Contoh himpunan perentang (2)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2b-himpunan-perentang-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2b himpunan perentang.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed line Span(P) = {p(0, 11, 1) p, r bilangan real} mentions r, which does not occur; the only parameter is p."
---

## Problem

Contoh himpunan perentang (2)

1. $S = \{(0, 0, 2), (0, 1, 0)\}$

   $\operatorname{Span}(S) = \{(0, a, b) \mid a, b \in \mathbb{R}\}$ subruang dari $\mathbb{R}^3$

2. $P = \{(0, 11, 1)\}$

   $$\operatorname{Span}(P) = \{p(0, 11, 1) \mid p, r \text{ bilangan real}\}$$

   $$= \{(0, 11p, p)\} \text{ ambil}$$

3. $Q = \{(0, 11, 1), (0, 0, 3)\}$

   $$\operatorname{Span}(Q) = \{\dots\}$$

   $$=$$

## Hint

Each span is the set of all linear combinations of the given vectors. Describe it in coordinates and check whether every vector of the surrounding space can be produced.

## Solution

1. Already computed on the slide: $\operatorname{Span}(S) = \{(0,a,b) \mid a,b \in \mathbb{R}\}$, the plane $x = 0$.

2. A combination of $P$ is $p(0,11,1) = (0, 11p, p)$, so

   $$\operatorname{Span}(P) = \{(0, 11p, p) \mid p \in \mathbb{R}\} = \{\alpha(0,11,1) \mid \alpha \in \mathbb{R}\},$$

   a line inside the plane $x = 0$. The handwritten note on the slide writes the same set as $\{(0,11\alpha,\alpha) \mid \alpha \in \mathbb{R}\}$ and marks $(0,1,1) \notin \operatorname{span}(P)$: membership would need $11\alpha = 1$ and $\alpha = 1$ at once, which is impossible.

3. A combination of $Q$ is $\alpha(0,11,1) + \beta(0,0,3) = (0, 11\alpha, \alpha + 3\beta)$. Therefore

   $$\operatorname{Span}(Q) = \{(0, 11\alpha, \alpha+3\beta) \mid \alpha, \beta \in \mathbb{R}\}.$$

   Given $(0,a,b)$, take $\alpha = \frac{a}{11}$ and $\beta = \frac{b - a/11}{3}$, so every $(0,a,b)$ is attained and

   $$\operatorname{Span}(Q) = \{(0, a, b) \mid a, b \in \mathbb{R}\}.$$

   The handwritten note on the slide reaches the same final answer.
