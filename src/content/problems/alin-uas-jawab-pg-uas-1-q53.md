---
id: "alin-uas-jawab-pg-uas-1-q53"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 53
question_label: "53"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 17)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 17)"
has_diagram: false
audit_notes:
  - "No key marking. The saved answer True is not correct, the nullity can be zero."
---

## Problem

$A\mathbf{x} = \mathbf{0}$ adalah SPL homogen over-determined, maka nulitas$(A)$ pasti bernilai positif.

## Hint

Over-determined only means more rows than columns. The columns can still be independent.

## Solution

**False.** Over-determined means the system has more equations than unknowns, but the columns can still be linearly independent. For $A = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$ (a $2 \times 1$ system) the only solution of $A\mathbf{x} = \mathbf{0}$ is $x = 0$, so the nullity is $0$.

## Rubric Notes

Source markings: no highlight, the saved answer is True.
