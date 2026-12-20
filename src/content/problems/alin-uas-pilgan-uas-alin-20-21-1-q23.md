---
id: "alin-uas-pilgan-uas-alin-20-21-1-q23"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 23
question_label: "23"
points: 1
language: "id"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: '$(1/\sqrt{2}, 1/\sqrt{2})$'
  - key: "b"
    text: '$(\sqrt{2}, 1/\sqrt{2})$'
  - key: "c"
    text: '$(1, 0)$'
  - key: "d"
    text: '$(-1, -1)$'
correct_choice:
  - "a"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-pilgan-uas-alin-20-21-1-q23.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini vektor satuan yang ortogonal dengan $(-1, 1)$ adalah...

## Hint

Orthogonal to $(-1,1)$ means equal coordinates. Unit means length one.

## Solution

Let $\mathbf{w} = (x, y)$. Orthogonality to $(-1, 1)$ requires

$$(-1, 1)\cdot(x, y) = -x + y = 0 \iff x = y,$$

so $\mathbf{w} = (x, x)$. Requiring unit length, $x^2 + x^2 = 1$, gives $x = \pm 1/\sqrt{2}$.

- **a:** $(1/\sqrt{2}, 1/\sqrt{2})$ has length $1$ and dot product $-1/\sqrt{2} + 1/\sqrt{2} = 0$. Correct.
- **b:** length $\sqrt{2 + 1/2} \neq 1$.
- **c:** dot product $-1 \neq 0$.
- **d:** orthogonal but of length $\sqrt{2}$, not a unit vector.

The answer is **a**.
