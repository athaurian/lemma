---
id: "alin-uas-pilgan-uas-alin-20-21-1-q25"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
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
    text: 'True'
  - key: "False"
    text: 'False'
correct_choice:
  - "True"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'The source prints ''dari V ke G'' although the maps go to W. The typo is kept verbatim and explained in the solution.'
---

## Problem

Transformasi linear $f$ dan $g$ memetakan ruang vektor $V$ ke $W$, $\alpha$ dan $\beta$ skalar, maka $\alpha f + \beta g$ juga transformasi linear dari $V$ ke $G$.

## Hint

Check the defining property of linearity for a linear combination of maps, coefficient by coefficient.

## Solution

For $\mathbf{u}, \mathbf{v} \in V$ and scalars $c, d$,

$$(\alpha f + \beta g)(c\mathbf{u} + d\mathbf{v}) = \alpha f(c\mathbf{u} + d\mathbf{v}) + \beta g(c\mathbf{u} + d\mathbf{v})$$
$$= \alpha\big(c f(\mathbf{u}) + d f(\mathbf{v})\big) + \beta\big(c g(\mathbf{u}) + d g(\mathbf{v})\big)$$
$$= c\big(\alpha f + \beta g\big)(\mathbf{u}) + d\big(\alpha f + \beta g\big)(\mathbf{v}),$$

so $\alpha f + \beta g$ is linear. The statement is **True** (the codomain letter $G$ is a typo for $W$ in the source. The claim is the standard fact that the set of linear maps is a vector space).
