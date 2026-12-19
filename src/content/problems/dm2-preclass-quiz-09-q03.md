---
id: "dm2-preclass-quiz-09-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 09 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-09"
question_number: 3
question_label: "3"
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
    text: "Transitif"
  - key: "4"
    text: "Antisimetri"
  - key: "5"
    text: "Irefleksif"
  - key: "6"
    text: "Asimetri"
correct_choice:
  - "3"
  - "6"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 9_ Attempt review.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 3 correct (14.00/14.00, overall grade 100.00/100.00)."
  - "Multiple-select. The relation and the set are MathJax figures, recovered from the PDF structure tree alt text and checked against 300 DPI renders."
  - "The option order follows the printed layout (x coordinates), not the text-extraction order. The per-option checkbox marks belong to the recorded attempt and were left out of the statement."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diberikan relasi $R = \{(1,2),(1,4),(2,3),(2,4),(3,2),(4,3)\}$ pada himpunan $A = \{1,2,3,4\}$.

Relasi $R$ bukan merupakan strict partial order karena $R$ tidak memiliki sifat-sifat berikut.

Select one or more:

1. Simetri
2. Refleksif
3. Transitif
4. Antisimetri
5. Irefleksif
6. Asimetri

## Hint

A strict partial order must be irreflexive, asymmetric, and transitive. One pair related in both directions already breaks asymmetry, and one missing shortcut breaks transitivity.

## Solution

Write $R = \{(1,2),(1,4),(2,3),(2,4),(3,2),(4,3)\}$ on $A = \{1,2,3,4\}$.

- Irreflexive: satisfied, since no pair $(x,x)$ is in $R$.
- Asymmetric: fails, because $(2,3) \in R$ and $(3,2) \in R$.
- Transitive: fails, because $(2,3) \in R$ and $(3,2) \in R$ but $(2,2) \notin R$, and because $(3,2) \in R$ and $(2,4) \in R$ but $(3,4) \notin R$.

The properties that a strict partial order requires and that $R$ lacks are asymmetry and transitivity, so the correct options are Asimetri and Transitif.

## Rubric Notes

Point weight printed in the source: 14.00, attempt scored 14.00/14.00 (Question 3, state Correct).

Official correct answers (verbatim from the review): Asimetri, Transitif.

All six properties were re-checked with Python over every pair, and the verdicts match the review.
