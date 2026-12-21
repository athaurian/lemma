---
id: "alin-notes-materi-ajar-5-2b-himpunan-perentang-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2b Himpunan Perentang"
paper_slug: "alin-notes-materi-ajar-5-2b-himpunan-perentang"
question_number: 8
question_label: "Contoh himpunan perentang (8)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2b-himpunan-perentang-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2b himpunan perentang.pdf (p. 10)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed Span(T) = {(a, b, 0) | a, b, c in R} = R3 has a stray c and is wrong: T spans only the xy-plane, because every vector of T has third coordinate 0."
  - "The element (1, 2, 0) is listed twice in T."
  - "The same slide appears again as Contoh himpunan perentang (9) on page 11."
---

## Problem

Contoh himpunan perentang (8)

$S = \{(0, 0, 2), (0, 1, 0), (3, 0, 0), (1, 2, 3)\}$

$\operatorname{Span}(S) = \{(a, b, c) \mid a, b, c \in \mathbb{R}\} = \mathbb{R}^3$

$T = \{(1, 2, 0), (0, 1, 0), (3, 0, 0), (1, 2, 0), (1, 1, 0)\}$

$\operatorname{Span}(T) = \{(a, b, 0) \mid a, b, c \in \mathbb{R}\} = \mathbb{R}^3$

## Hint

Look at the third coordinate of every vector in $T$. A span cannot produce a nonzero value in a coordinate where every generating vector is zero.

## Solution

For $S$: the first three vectors alone span $\mathbb{R}^3$, since $\alpha(0,0,2) + \beta(0,1,0) + \gamma(3,0,0) = (3\gamma, \beta, 2\alpha)$ can equal any $(a,b,c)$. Adding $(1,2,3)$ keeps the span equal to $\mathbb{R}^3$, as printed.

For $T$: every vector has third coordinate $0$, so every combination has third coordinate $0$:

$$\operatorname{Span}(T) \subseteq \{(a, b, 0) \mid a, b \in \mathbb{R}\}.$$

The first three vectors already reach the whole plane, because $\alpha(1,2,0) + \beta(0,1,0) + \gamma(3,0,0) = (\alpha + 3\gamma, 2\alpha + \beta, 0)$ and any $(a,b,0)$ is obtained from suitable parameters. Therefore

$$\operatorname{Span}(T) = \{(a, b, 0) \mid a, b \in \mathbb{R}\},$$

the $xy$-plane, not $\mathbb{R}^3$. The printed set-builder contains a stray $c$, and the conclusion $= \mathbb{R}^3$ is false: for example $(0,0,1) \notin \operatorname{Span}(T)$.
