---
id: "alin-quiz-npc-asis-pra-uts-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Asistensi Pra-UTS"
paper_slug: "alin-quiz-npc-asis-pra-uts"
question_number: 13
question_label: "10"
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/Asis Pra UTS.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Google Slides export. The problem slide prints the official answer."
  - "No academic year or term is printed in the deck. Both are recorded as Unknown."
---

## Problem

Setiap himpunan yang bergantung linear pasti memuat basis

## Hint

A set that contains the zero vector is dependent. Can such a set contain a basis of the whole space?

## Solution

Take $S = \{(0,0), (1,0)\}$ in $\mathbb{R}^2$. It is linearly dependent because it contains the zero vector, but no subset is a basis of $\mathbb{R}^2$: a subset that omits $(1,0)$ does not span, and a subset that keeps $(0,0)$ stays dependent. So $S$ contains no basis, and the statement is **SALAH**.

The claim is only true for a set that contains a maximal independent subset spanning the space, which a dependent set need not have.

## Rubric Notes

Official answer (printed on the slide): SALAH.
