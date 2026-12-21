---
id: "alin-notes-materi-ajar-5-2b-himpunan-perentang-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2b Himpunan Perentang"
paper_slug: "alin-notes-materi-ajar-5-2b-himpunan-perentang"
question_number: 4
question_label: "Contoh himpunan perentang (4)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2b-himpunan-perentang-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2b himpunan perentang.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh himpunan perentang (4)

**1.** $S = \{(0, 1, 2)\}$

$\operatorname{Span}(S) = \dots$

**2.** $P = \{(0, 1, 2), (1, 0, 0)\}$

$\operatorname{Span}(P) = \dots$

**3.** $T = \{(0, 1, 2), (0, 1, 0)\}$

$\operatorname{Span}(T) =$

**4.** $Z = \{(0, 1, 2), (0, 0, 1)\}$

$\operatorname{Span}(Z) =$

## Hint

Write a general linear combination and collect it into the form $(x, y, z)$. Then see which coordinates can vary freely.

## Solution

**1.** A combination is $a(0,1,2) = (0,a,2a)$, which gives $\operatorname{Span}(S) = \{(0,a,2a) \mid a \in \mathbb{R}\}$, a line. This is the answer handwritten on the slide.

**2.** $\alpha(0,1,2) + \beta(1,0,0) = (\beta, \alpha, 2\alpha)$, so $\operatorname{Span}(P) = \{(a,b,2b) \mid a,b \in \mathbb{R}\}$, the plane $z = 2y$. The handwritten answer on the slide is the same set.

**3.** $\alpha(0,1,2) + \beta(0,1,0) = (0, \alpha+\beta, 2\alpha)$. Given $(0,a,b)$, take $\alpha = \frac{b}{2}$ and $\beta = a - \frac{b}{2}$, and $\operatorname{Span}(T) = \{(0,a,b) \mid a,b \in \mathbb{R}\}$, the whole plane $x = 0$.

**4.** $\alpha(0,1,2) + \beta(0,0,1) = (0, \alpha, 2\alpha+\beta)$. Given $(0,a,b)$, take $\alpha = a$ and $\beta = b - 2a$, giving $\operatorname{Span}(Z) = \{(0,a,b) \mid a,b \in \mathbb{R}\}$ as well.

Items 3 and 4 span the same plane, while items 1 and 2 span a line and a different plane.
