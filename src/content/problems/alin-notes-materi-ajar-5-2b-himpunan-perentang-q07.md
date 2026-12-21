---
id: "alin-notes-materi-ajar-5-2b-himpunan-perentang-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2b Himpunan Perentang"
paper_slug: "alin-notes-materi-ajar-5-2b-himpunan-perentang"
question_number: 7
question_label: "Contoh himpunan perentang (7)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2b-himpunan-perentang-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2b himpunan perentang.pdf (p. 9)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The last line repeats R3 direntang oleh S under T; it is a copy-paste of the line above and is false for T, whose span is only the plane x = 0."
---

## Problem

Contoh himpunan perentang (7)

$S = \{(0, 0, 2), (0, 1, 0), (3, 0, 0)\}$

$\operatorname{Span}(S) = \{(a, b, c) \mid a, b, c \in \mathbb{R}\} = \mathbb{R}^3$

$\mathbb{R}^3$ direntang oleh $S$

$T = \{(0, 0, 2), (0, 1, 0), (0, 1, 2)\}$

$\operatorname{Span}(T) = \dots$

$\mathbb{R}^3$ direntang oleh $S$

## Hint

Every vector of $T$ has first coordinate $0$. Check whether a vector with nonzero first coordinate can be a combination of them.

## Solution

For $S$: $\alpha(0,0,2) + \beta(0,1,0) + \gamma(3,0,0) = (3\gamma, \beta, 2\alpha)$, and

$$(a,b,c) = \tfrac{a}{3}(3,0,0) + b(0,1,0) + \tfrac{c}{2}(0,0,2) \in \operatorname{Span}(S).$$

$\operatorname{Span}(S) = \mathbb{R}^3$, as printed.

For $T$, a combination is

$$\alpha(0,0,2) + \beta(0,1,0) + \gamma(0,1,2) = (0, \beta+\gamma, 2\alpha+2\gamma),$$

and every combination has first coordinate $0$. Every $(0,a,b)$ is reached as well:

$$(0,a,b) = a(0,1,0) + \tfrac{b}{2}(0,0,2).$$

Hence

$$\operatorname{Span}(T) = \{(0, a, b) \mid a, b \in \mathbb{R}\},$$

the plane $x = 0$, not $\mathbb{R}^3$. For example $(1,0,0) \notin \operatorname{Span}(T)$.

The final line "$\mathbb{R}^3$ direntang oleh $S$" repeats the line above it and does not apply to $T$: $T$ does not span $\mathbb{R}^3$.
