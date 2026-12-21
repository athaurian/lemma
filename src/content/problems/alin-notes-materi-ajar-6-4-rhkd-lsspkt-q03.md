---
id: "alin-notes-materi-ajar-6-4-rhkd-lsspkt-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.4 RHKD LSSPKT"
paper_slug: "alin-notes-materi-ajar-6-4-rhkd-lsspkt"
question_number: 3
question_label: "Latihan: makna diagram dan persamaan normal"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_4 RHKD LSSPKT.pdf (pp. 17-18)"
rubric_files: []
has_diagram: true
audit_notes:
  - "The diagram is re-drawn from the photographed slide with TikZ. The derivation on p. 18 is the instructor's answer to this exercise."
---

## Problem

![Plane W = Coll(A) with vector b, its projection on the plane, the vector Ax* and the error e](/diagrams/alin-notes-materi-ajar-6-4-rhkd-lsspkt-q03-fig1.svg)

Jelaskan makna diagram berikut, turunkan rumus persamaan normal.

## Hint

Read the picture as the decomposition of $b$ into its projection on $W = \operatorname{Coll}(A)$ and an error vector perpendicular to $W$. Use $W^\perp = \operatorname{Null}(A^T)$ to turn perpendicularity into an equation.

## Solution

The diagram shows the geometry of the least squares problem for $Ax = b$. The plane is $W = \operatorname{Coll}(A)$, the set of all vectors of the form $Ax$. The vector $b$ need not lie in $W$. Its closest point in $W$ is the orthogonal projection $\operatorname{proy}_W b$, drawn as the vector $Ax^*$, where $x^*$ is a coefficient vector with $Ax^* = \operatorname{proy}_W b$. The dashed vector $e = b - Ax^*$ is the error, and it is perpendicular to $W$.

Since $e \perp W$ and $W^\perp = \operatorname{Null}(A^T)$, we have $e \in \operatorname{Null}(A^T)$, that is, $A^T e = 0$. Substituting $e = b - Ax^*$ gives

$$A^T(b - Ax^*) = 0 \qquad \Longrightarrow \qquad A^T A x^* = A^T b.$$

This is the normal equation of the system $Ax = b$.

The equation characterizes the least squares solution. For any $x$, the vector $Ax$ lies in $W$, so $b - Ax = (b - \operatorname{proy}_W b) + (\operatorname{proy}_W b - Ax)$ is a sum of two orthogonal vectors. Pythagoras gives

$$\lVert b - Ax \rVert^2 = \lVert b - \operatorname{proy}_W b \rVert^2 + \lVert \operatorname{proy}_W b - Ax \rVert^2 \ge \lVert b - \operatorname{proy}_W b \rVert^2,$$

with equality exactly when $Ax = \operatorname{proy}_W b$. So minimizing $\lVert Ax - b \rVert$ is the same as solving the consistent system $Ax = \operatorname{proy}_W b$. In the other direction, if $A^T A x = A^T b$, then $b - Ax \in \operatorname{Null}(A^T) = W^\perp$, so $Ax$ is the orthogonal projection of $b$ on $W$ by uniqueness. Hence solving the normal equation gives all least squares solutions.
