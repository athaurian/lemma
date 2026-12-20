---
id: "alin-uas-jawab-pg-uas-1-q65"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 65
question_label: "65"
points: 1
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 21)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 21)"
has_diagram: false
---

## Problem

Diketahui bahwa $T : R^n \to R^m$, maka $\operatorname{Range}(T)$ adalah subruang dari $R^m$.

## Hint

The range of a linear map is closed under addition and scalar multiplication, and it lives in the codomain.

## Solution

**True.** $\operatorname{Range}(T) = \{T(\mathbf{x}) : \mathbf{x} \in R^n\}$ is contained in $R^m$, contains $\mathbf{0} = T(\mathbf{0})$, and is closed under addition and scalar multiplication because $T$ is linear. Equivalently, $\operatorname{Range}(T) = \operatorname{Col}([T])$, a subspace of $R^m$.

## Rubric Notes

Source markings: **True** is highlighted and also saved.
