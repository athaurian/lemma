---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q85"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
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
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 28)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: False is selected and True is highlighted as the corrected answer."
  - "The source prints 'dari V ke G', presumably meaning W. Kept verbatim."
---

## Problem

Transformasi linear $f$ dan $g$ memetakan ruang vektor $V$ ke $W$, $\alpha$ dan $\beta$ skalar, maka $\alpha f + \beta g$ juga transformasi linear dari $V$ ke $G$.

## Hint

Check additivity and homogeneity of $(\alpha f + \beta g)$ using the same properties for $f$ and $g$.

## Solution

For $\mathbf{u}, \mathbf{v} \in V$ and a scalar $c$:

$$(\alpha f + \beta g)(\mathbf{u} + \mathbf{v}) = \alpha f(\mathbf{u} + \mathbf{v}) + \beta g(\mathbf{u} + \mathbf{v}) = (\alpha f + \beta g)(\mathbf{u}) + (\alpha f + \beta g)(\mathbf{v}),$$

and similarly $(\alpha f + \beta g)(c\mathbf{u}) = c(\alpha f + \beta g)(\mathbf{u})$. So the combination is linear (with codomain $W$, printed as $G$). The statement is **True**.
