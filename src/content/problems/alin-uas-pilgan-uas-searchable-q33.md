---
id: 'alin-uas-pilgan-uas-searchable-q33'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 33
question_label: "33"
points: 1
language: "id"
topics:
  - 'vector-spaces'
  - 'linear-systems'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$\operatorname{Nulitas}(A) \ge 3$'
  - key: 'b'
    text: '$\operatorname{Nulitas}(A) = 4$'
  - key: 'c'
    text: '$\operatorname{Nulitas}(A) = 6$'
  - key: 'd'
    text: '$\operatorname{Nulitas}(A) < 3$'
correct_choice:
  - 'a'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 11)'
rubric_files: []
has_diagram: false
---

## Problem

Diberikan $A$ matriks berordo $4 \times 7$, maka pernyataan yang selalu **benar** adalah...

## Hint

Use the rank-nullity theorem with $7$ columns and $\operatorname{rank}(A) \le 4$.

## Solution

The rank of $A$ is at most its number of rows, so $\operatorname{rank}(A) \le 4$. The rank-nullity theorem gives

$$\operatorname{Nulitas}(A) = 7 - \operatorname{rank}(A) \ge 7 - 4 = 3.$$

So **a** is always true. The exact value of the nullity depends on $A$, so the other options can fail. The zero matrix has nullity $7$, while a rank-$4$ matrix has nullity $3$.
