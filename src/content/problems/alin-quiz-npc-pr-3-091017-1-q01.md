---
id: "alin-quiz-npc-pr-3-091017-1-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 1
question_label: "A.1"
points: 5
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-3-091017-1-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
---

## Problem

Jawablah dengan Benar/Salah untuk pernyataan-pernyataan berikut ini disertai dengan penjelasan Anda.

1. [5] $\{(a, b, c, 10) \mid a, b, c \in \mathbb{R}\}$ merupakan subruang dari $\mathbb{R}^{4}$.

## Hint

A subspace of $\mathbb{R}^4$ must contain the zero vector and be closed under scalar multiplication.

## Solution

**SALAH.** Let $S = \{(a,b,c,10) \mid a,b,c \in \mathbb{R}\}$. The zero vector of $\mathbb{R}^4$ is $(0,0,0,0)$, and it is not in $S$ because its fourth coordinate is $0 \neq 10$.

$S$ also fails closure under scalar multiplication: $(0,0,0,10) \in S$, but

$$2 \cdot (0,0,0,10) = (0,0,0,20) \notin S.$$

Since a subspace must contain the zero vector and be closed under scalar multiplication, $S$ is not a subspace of $\mathbb{R}^4$.
