---
id: "alin-notes-6-4-rhkd-lss-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.4 Ruang Hasil Kali Dalam (Kuadrat Terkecil)"
paper_slug: "alin-notes-6-4-rhkd-lss"
question_number: 3
question_label: "Latihan: makna diagram"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/6.4 RHKD LSS.pdf (p. 14)"
rubric_files: []
has_diagram: true
---

## Problem

![Plane W = Coll(A) with the projection of b onto it and the error vector e](/diagrams/alin-notes-6-4-rhkd-lss-q03-fig1.svg)

SPL $Ax = \operatorname{proy}_{\operatorname{Coll}(A)} b$.

Latihan: jelaskan makna diagram di atas.

## Hint

Read the diagram as a decomposition of $b$ into a component inside the column space of $A$ and an error component perpendicular to it.

## Solution

$W = \operatorname{Coll}(A)$ is the column space of $A$, the set of all vectors of the form $Ax$. The vector $b$ need not lie in $W$. Its closest point in $W$ is the orthogonal projection $\operatorname{proy}_W b$, drawn on the diagram as the vector $Ax^*$: $x^*$ is a coefficient vector with $Ax^* = \operatorname{proy}_W b$.

The error vector $e = b - Ax^*$ is perpendicular to $W$. Hence $e \in W^{\perp} = \operatorname{Null}(A^T)$, which means $A^T(b - Ax^*) = 0$, that is,

$$A^T A x^* = A^T b.$$

This is the normal system. The system $Ax = \operatorname{proy}_W b$ is consistent because $\operatorname{proy}_W b \in W$, and solving it is equivalent to solving the normal system. Its solution $x^*$ minimizes $\lVert Ax - b \rVert$ over all $x$.