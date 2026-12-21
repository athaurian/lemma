---
id: "alin-notes-materi-ajar-5-2b-himpunan-perentang-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2b Himpunan Perentang"
paper_slug: "alin-notes-materi-ajar-5-2b-himpunan-perentang"
question_number: 1
question_label: "Contoh himpunan perentang (1)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2b-himpunan-perentang-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2b himpunan perentang.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide writes p(0, 0, 2) + q(0, 1, 0) = (0, p, 2q) and b = 2p; the second coordinate is q, so the correct substitution is a = q, b = 2p."
  - "The printed membership conclusions (1, 1, 7) not in span(S) and (0, 1, 7) in span(S) are correct."
---

## Problem

Contoh himpunan perentang (1)

1. $S = \{(0, 0, 2), (0, 1, 0)\}$

   $\operatorname{Span}(S)$ adalah himpunan semua kombinasi linier vektor-vektor $S$.

   $$\operatorname{Span}(S) = \{p(0, 0, 2) + q(0, 1, 0) \mid p, q \text{ bil real}\}$$

   $$= \{(0, p, 2q) \mid p, q \text{ bil real}\}$$

   $$\text{ambil } a = p,\ b = 2p$$

   $\operatorname{Span}(S) = \{(0, a, b) \mid a, b \in \mathbb{R}\}$ subruang dari $\mathbb{R}^3$

   $(1, 1, 7) \notin \operatorname{span}(S)$

   $(0, 1, 7) \in \operatorname{span}(S)$

## Hint

Write a general linear combination coordinate by coordinate, then test membership by solving for the two parameters.

## Solution

For $u_1 = (0,0,2)$ and $u_2 = (0,1,0)$, a general combination is

$$p u_1 + q u_2 = p(0,0,2) + q(0,1,0) = (0, q, 2p).$$

The slide writes $(0, p, 2q)$, which swaps the parameters: the second coordinate comes from $u_2$ and equals $q$, while the third comes from $u_1$ and equals $2p$. The correct substitution is $a = q$, $b = 2p$, and since $p$ and $q$ range independently over the reals,

$$\operatorname{Span}(S) = \{(0, a, b) \mid a, b \in \mathbb{R}\},$$

the plane $x = 0$ in $\mathbb{R}^3$.

For membership, $(1,1,7)$ has first coordinate $1 \ne 0$, so it is not in the span. For $(0,1,7)$ take $q = 1$ and $2p = 7$, that is $p = \frac{7}{2}$:

$$(0,1,7) = \tfrac{7}{2}(0,0,2) + 1(0,1,0) \in \operatorname{Span}(S).$$

Both printed membership conclusions are correct.
