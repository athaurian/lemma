---
id: "dm2-preclass-quiz-09-q07"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 09 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-09"
question_number: 7
question_label: "7"
points: 14
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: "Simetri"
  - key: "2"
    text: "Refleksif"
  - key: "3"
    text: "Irefleksif"
  - key: "4"
    text: "Transitif"
  - key: "5"
    text: "Asimetri"
  - key: "6"
    text: "Antisimetri"
correct_choice:
  - "4"
  - "6"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 9_ Attempt review.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 7 correct (14.00/14.00, overall grade 100.00/100.00)."
  - "Multiple-select. The relation and the set are MathJax figures, recovered from the PDF structure tree alt text and checked against 300 DPI renders."
  - "The option order follows the printed layout (x coordinates), not the text-extraction order. The per-option checkbox marks belong to the recorded attempt and were left out of the statement."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diberikan relasi $R = \{(1,1),(1,3),(2,2),(3,1),(3,3),(4,1),(4,4)\}$ pada himpunan $A = \{1,2,3,4\}$.

Relasi $R$ bukan merupakan non-strict partial order karena $R$ tidak memiliki sifat-sifat berikut (tandai hanya sifat yang relevan).

Select one or more:

1. Simetri
2. Refleksif
3. Irefleksif
4. Transitif
5. Asimetri
6. Antisimetri

## Hint

A non-strict partial order must be reflexive, antisymmetric, and transitive. One pair related in both directions kills antisymmetry, and one missing shortcut kills transitivity.

## Solution

Write $R = \{(1,1),(1,3),(2,2),(3,1),(3,3),(4,1),(4,4)\}$ on $A = \{1,2,3,4\}$.

- Reflexive: satisfied, since $(1,1)$, $(2,2)$, $(3,3)$ and $(4,4)$ are all in $R$.
- Antisymmetric: fails, because $(1,3) \in R$ and $(3,1) \in R$ while $1 \neq 3$.
- Transitive: fails, because $(4,1) \in R$ and $(1,3) \in R$ but $(4,3) \notin R$.

The properties that a non-strict partial order requires and that $R$ lacks are antisymmetry and transitivity, so the correct options are Antisimetri and Transitif.

## Rubric Notes

Point weight printed in the source: 14.00, attempt scored 14.00/14.00 (Question 7, state Correct).

Official correct answers (verbatim from the review): Antisimetri, Transitif.

All six properties were re-checked with Python over every pair, and the verdicts match the review.
