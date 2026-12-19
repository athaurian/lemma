---
id: "dm2-preclass-quiz-09-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 09 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-09"
question_number: 2
question_label: "2"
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
    text: "Antisimetri"
  - key: "3"
    text: "Asimetri"
  - key: "4"
    text: "Irefleksif"
  - key: "5"
    text: "Transitif"
  - key: "6"
    text: "Refleksif"
correct_choice:
  - "5"
  - "6"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 9_ Attempt review.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 2 correct (14.00/14.00, overall grade 100.00/100.00)."
  - "Multiple-select. The relation and the set are MathJax figures, recovered from the PDF structure tree alt text and checked against 300 DPI renders."
  - "The option order follows the printed layout (x coordinates), not the text-extraction order. The per-option checkbox marks belong to the recorded attempt and were left out of the statement."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diberikan relasi $R = \{(1,2),(2,2),(2,4),(3,4)\}$ pada himpunan $A = \{1,2,3,4\}$.

Relasi $R$ bukan merupakan non-strict partial order karena $R$ tidak memiliki sifat-sifat berikut. (Tandai hanya sifat yang relevan).

Select one or more:

1. Simetri
2. Antisimetri
3. Asimetri
4. Irefleksif
5. Transitif
6. Refleksif

## Hint

A non-strict partial order must be reflexive, antisymmetric, and transitive. Check the three properties in turn and look for a missing pair such as $(x,x)$ or a missing shortcut $xRz$.

## Solution

Write $R = \{(1,2),(2,2),(2,4),(3,4)\}$ on $A = \{1,2,3,4\}$.

- Reflexive: fails, because $(1,1)$, $(3,3)$ and $(4,4)$ are missing from $R$.
- Antisymmetric: satisfied, since no two distinct elements are related in both directions.
- Transitive: fails, because $(1,2) \in R$ and $(2,4) \in R$ but $(1,4) \notin R$.

The properties that a non-strict partial order requires and that $R$ lacks are reflexivity and transitivity, so the correct options are Refleksif and Transitif.

## Rubric Notes

Point weight printed in the source: 14.00, attempt scored 14.00/14.00 (Question 2, state Correct).

Official correct answers (verbatim from the review): Refleksif, Transitif.

All six properties were re-checked with Python over every pair, and the verdicts match the review.
