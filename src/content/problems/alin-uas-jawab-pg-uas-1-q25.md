---
id: "alin-uas-jawab-pg-uas-1-q25"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 25
question_label: "25"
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
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 8)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 8)"
has_diagram: false
audit_notes:
  - "The statement prints 'dari V ke G' at the end, presumably a typo for W. It was transcribed verbatim."
---

## Problem

Transformasi linear $f$ dan $g$ memetakan ruang vektor $V$ ke $W$, $\alpha$ dan $\beta$ skalar, maka $\alpha f + \beta g$ juga transformasi linear dari $V$ ke $G$.

## Hint

Check additivity and homogeneity of $\alpha f + \beta g$ using the linearity of $f$ and $g$.

## Solution

**True.** For any $\mathbf{u}, \mathbf{v} \in V$ and scalar $c$,

$$(\alpha f + \beta g)(\mathbf{u} + c\mathbf{v}) = \alpha(f(\mathbf{u}) + c f(\mathbf{v})) + \beta(g(\mathbf{u}) + c g(\mathbf{v})) = (\alpha f + \beta g)(\mathbf{u}) + c(\alpha f + \beta g)(\mathbf{v}),$$

so $\alpha f + \beta g$ is linear.

## Rubric Notes

Source markings: **True** is highlighted (the intended answer), the saved answer is False.
