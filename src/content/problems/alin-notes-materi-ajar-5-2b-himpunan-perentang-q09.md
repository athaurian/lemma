---
id: "alin-notes-materi-ajar-5-2b-himpunan-perentang-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2b Himpunan Perentang"
paper_slug: "alin-notes-materi-ajar-5-2b-himpunan-perentang"
question_number: 9
question_label: "R2"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2b himpunan perentang.pdf (p. 16-18)"
rubric_files: []
has_diagram: false
---

## Problem

$R^2$

**1.** Apakah himp dua vektor dapat merentang $\mathbb{R}^2$?

**2.** Apakah himp satu vektor dapat merentang $\mathbb{R}^2$?

**3.** Untuk merentang $\mathbb{R}^2$ minimal himpunan terdiri atas .... vektor

## Hint

The span of a set of vectors in $\mathbb{R}^2$ is at most as large as the number of directions the vectors provide. Two vectors that are scalar multiples of each other give only one direction.

## Solution

**1.** Yes, provided the two vectors are linearly independent, that is, neither is a scalar times the other. For example $\{(1,0),(0,1)\}$ spans $\mathbb{R}^2$. If the two vectors are dependent they span only a line. The handwritten answer on the slide is "ya" with "bebas linear".

**2.** No. One vector $v$ spans $\{tv \mid t \in \mathbb{R}\}$, which is a line through the origin, or $\{0\}$ when $v = 0$. Neither is all of $\mathbb{R}^2$. The handwritten answer on the slide is "no".

**3.** Two. A single vector is not enough by part 2, and two linearly independent vectors already span $\mathbb{R}^2$. The handwritten answer on the slide is "2".
