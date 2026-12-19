---
id: "dm2-preclass-quiz-09-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 09 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-09"
question_number: 1
question_label: "1"
points: 14
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: "Refleksif"
  - key: "2"
    text: "Transitif"
  - key: "3"
    text: "Irefleksif"
  - key: "4"
    text: "Simetri"
  - key: "5"
    text: "Antisimetri"
  - key: "6"
    text: "Asimetri"
correct_choice:
  - "3"
  - "6"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 9_ Attempt review.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 1 correct (14.00/14.00, overall grade 100.00/100.00)."
  - "Multiple-select. The relation and the set are MathJax figures, recovered from the PDF structure tree alt text and checked against 300 DPI renders."
  - "The per-option checkbox marks belong to the recorded attempt and were left out of the statement."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diberikan relasi $R = \{(1,1),(1,4),(3,3),(4,1),(4,4)\}$ pada himpunan $A = \{1,2,3,4\}$.

Relasi $R$ bukan merupakan strict partial order karena $R$ tidak memiliki sifat-sifat berikut. (tandai hanya sifat yang relevan).

Select one or more:

1. Refleksif
2. Transitif
3. Irefleksif
4. Simetri
5. Antisimetri
6. Asimetri

## Hint

A strict partial order must be irreflexive, asymmetric, and transitive. Test each of the three properties separately against the pairs of $R$.

## Solution

Write $R = \{(1,1),(1,4),(3,3),(4,1),(4,4)\}$ on $A = \{1,2,3,4\}$.

- Irreflexive: fails, since $(1,1)$, $(3,3)$ and $(4,4)$ all belong to $R$.
- Asymmetric: fails, since $(1,4) \in R$ and $(4,1) \in R$ at the same time.
- Transitive: satisfied. For every $xRy$ and $yRz$ the pair $xRz$ is also in $R$, for example $(1,4)$ and $(4,1)$ give $(1,1)$, and $(4,1)$ and $(1,4)$ give $(4,4)$.

The properties that a strict partial order requires and that $R$ lacks are irreflexivity and asymmetry, so the correct options are Irefleksif and Asimetri.

## Rubric Notes

Point weight printed in the source: 14.00, attempt scored 14.00/14.00 (Question 1, state Correct).

Official correct answers (verbatim from the review): Irefleksif, Asimetri.

All six properties were re-checked with Python over every pair, and the verdicts match the review.
