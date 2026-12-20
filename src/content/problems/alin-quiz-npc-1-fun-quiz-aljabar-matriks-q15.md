---
id: "alin-quiz-npc-1-fun-quiz-aljabar-matriks-q15"
course: "alin"
academic_year: "2020/2021"
term: "Even"
assessment_type: "quiz"
assessment_title: "Fun Quiz 1 Aljabar Matriks"
paper_slug: "alin-quiz-npc-1-fun-quiz-aljabar-matriks"
question_number: 15
question_label: "15"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/1. Fun Quiz Aljabar Matriks.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Slide deck exported from Google Slides. Each problem slide is followed by its official solution slide."
  - "Academic year and term are inferred from the date printed on the cover (07 Maret 2021), in the Even semester of 2020/2021. The paper does not print them explicitly."
---

## Problem

Jumlahan matriks bersifat komutatif tetapi tidak asosiatif

## Hint

Check associativity entrywise. Is $(a_{ij} + b_{ij}) + c_{ij}$ equal to $a_{ij} + (b_{ij} + c_{ij})$?

## Solution

The statement is false. Matrix addition is both commutative and associative, because each entry is an ordinary number:
$$(A + B)_{ij} = a_{ij} + b_{ij} = b_{ij} + a_{ij} = (B + A)_{ij},$$
$$((A + B) + C)_{ij} = (a_{ij} + b_{ij}) + c_{ij} = a_{ij} + (b_{ij} + c_{ij}) = (A + (B + C))_{ij}.$$
Therefore $A + B = B + A$ and $(A + B) + C = A + (B + C)$.

## Rubric Notes

Official answer (verbatim): "(SALAH)".
