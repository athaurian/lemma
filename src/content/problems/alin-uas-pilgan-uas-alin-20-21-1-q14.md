---
id: "alin-uas-pilgan-uas-alin-20-21-1-q14"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 14
question_label: "14"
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
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ isomorfis dengan $B$, $B$ isomorfis dengan $D$, maka $A$ isomorfis dengan $D$.

## Hint

Isomorphism is an equivalence relation. Compose the two isomorphisms.

## Solution

Isomorphic means there is an invertible linear map between the spaces. Let $T : A \to B$ and $S : B \to D$ be isomorphisms. Then the composition

$$S \circ T : A \to D$$

is linear and invertible (a composition of isomorphisms is an isomorphism), so $A$ is isomorphic to $D$. This is transitivity of the isomorphism relation. The statement is **True**.
