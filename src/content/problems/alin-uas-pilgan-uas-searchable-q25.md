---
id: 'alin-uas-pilgan-uas-searchable-q25'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 25
question_label: "25"
points: 1
language: "id"
topics:
  - 'linear-transformations'
difficulty: 1
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice:
  - 'True'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 8)'
rubric_files: []
audit_notes:
  - 'The statement prints the codomain as G, evidently a typo for W.'
has_diagram: false
---

## Problem

Transformasi linear $f$ dan $g$ memetakan ruang vektor $V$ ke $W$, $\alpha$ dan $\beta$ skalar, maka $\alpha f + \beta g$ juga transformasi linear dari $V$ ke $G$.

## Hint

Check that a linear combination of linear maps preserves addition and scalar multiplication.

## Solution

Define $h = \alpha f + \beta g$, that is $h(\mathbf{v}) = \alpha f(\mathbf{v}) + \beta g(\mathbf{v})$. For $\mathbf{u}, \mathbf{v} \in V$ and a scalar $c$,

$$h(\mathbf{u} + c\mathbf{v}) = \alpha f(\mathbf{u} + c\mathbf{v}) + \beta g(\mathbf{u} + c\mathbf{v}) = \alpha(f(\mathbf{u}) + cf(\mathbf{v})) + \beta(g(\mathbf{u}) + cg(\mathbf{v})) = h(\mathbf{u}) + c\,h(\mathbf{v}),$$

because $f$ and $g$ are linear. So $h$ is linear from $V$ to $W$. The statement is **True**. The codomain printed as $G$ is evidently a typo for $W$.
