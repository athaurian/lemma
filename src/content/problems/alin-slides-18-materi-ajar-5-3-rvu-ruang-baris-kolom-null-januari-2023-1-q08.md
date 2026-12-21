---
id: "alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (Materi Ajar 5_3, Jan 2023)"
paper_slug: "alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1"
question_number: 8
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/18_Materi Ajar 5_3 RVU Ruang baris kolom null Januari 2023 (1).pdf (p. 26)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide prints \"untuk setiap matrik b7 x 1\", but b must be 5 x 1 for Ax = b with A of order 5 x 7. The explanation is in the solution."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 26:

Jika $A$ adalah matrik $5\times 7$, maka untuk setiap matrik $b_{7\times 1}$, maka $Ax=b$ merupakan sistem underdetermined. Sehingga, $Ax=b$ harus konsisten untuk beberapa $b$, dan untuk setiap $b$, solusi umumnya memiliki $7-r$ parameter, dengan $r$ adalah rank$(A)$.

Jelaskan mengapa $Ax=b$ underdetermined ketika sistem tersebut konsisten, dan mengapa banyak parameternya $7-r$.

## Hint

Count pivots. A $5\times 7$ matrix has at most $5$ pivots, so at least $7-5=2$ columns are free. A system is underdetermined when it has more unknowns than independent equations.

## Solution

Let $r=\operatorname{rank}(A)$. Since $A$ has $5$ rows, $r\le 5$, and since it has $7$ columns, its nullity is

$$\operatorname{nulitas}(A)=7-r\ge 7-5=2>0.$$

If $Ax=b$ is consistent, its general solution is $x=x_p+x_h$ with $x_h\in\operatorname{Null}(A)$. So it has $7-r$ free parameters and infinitely many solutions. That is what underdetermined means here: there are more unknowns ($7$) than independent equations ($r\le 5$).

The column space of $A$ has dimension $r\le 5$, so it is a proper subspace of $\mathbb{R}^5$ whenever $r<5$. Hence $Ax=b$ is consistent only for those $b$ that lie in $\operatorname{Coll}(A)$, which is what the slide means by "konsisten untuk beberapa $b$". For every such $b$ the number of parameters is exactly $7-r$.

Note on the printed dimension: the slide says $b_{7\times 1}$, but $b$ must be $5\times 1$ for $Ax=b$ to be defined when $A$ is $5\times 7$.
