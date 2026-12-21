---
id: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.3 RVU Ruang Baris, Kolom, Null"
paper_slug: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null"
question_number: 13
question_label: "Contoh 26"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_3 RVU Ruang Baris, Kolom, Null.pdf (p. 37)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints \"untuk setiap matrik b7 x 1\", but b must be 5 x 1 for Ax = b with A of order 5 x 7. The explanation is in the solution."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 26:

Jika $A$ adalah matrik $5\times7$, maka untuk setiap matrik $b_{7\times1}$, maka $Ax=b$ merupakan sistem underdetermined. Sehingga, $Ax=b$ harus konsisten untuk beberapa $b$, dan untuk setiap $b$, solusi umumnya memiliki $7-r$ parameter, dengan $r$ adalah rank$(A)$.

Jelaskan mengapa $Ax=b$ selalu underdetermined ketika sistem tersebut konsisten, dan mengapa banyak parameternya $7-r$.

## Hint

Count pivots. A $5\times7$ matrix has at most $5$ pivots, so at least $7-5=2$ columns are free. A system is underdetermined when it has more unknowns than independent equations.

## Solution

Let $r=\operatorname{rank}(A)$. Since $A$ has $5$ rows, $r\le5$, and since it has $7$ columns, the nullity is

$$\operatorname{nulitas}(A)=7-r\ge7-5=2>0.$$

If $Ax=b$ is consistent, its general solution is $x=x_p+x_h$ with $x_h\in\operatorname{Null}(A)$, so it has $7-r$ free parameters and infinitely many solutions. That is what underdetermined means: more unknowns ($7$) than the rank of the coefficient matrix ($r\le5$).

The column space of $A$ has dimension $r\le5$, so it is a proper subspace of $\mathbb{R}^5$ whenever $r<5$. Hence $Ax=b$ is consistent only for those $b$ that lie in $\operatorname{Coll}(A)$, which is what the slide means by "konsisten untuk beberapa $b$". For every such $b$, the number of parameters is exactly $7-r$.

Note on the printed dimension: the slide says $b_{7\times1}$, but $b$ must be $5\times1$ for $Ax=b$ to be defined when $A$ is $5\times7$.
