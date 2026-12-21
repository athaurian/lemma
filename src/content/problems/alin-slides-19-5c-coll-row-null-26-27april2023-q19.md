---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 19
question_label: "Contoh 25"
points: null
language: "id"
topics:
  - "linear-systems"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-19-5c-coll-row-null-26-27april2023-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 73-74)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the 19_5c deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 25:

$A$ berordo $5 \times 7$, rank $4$, dan jika $A\mathbf{x} = \mathbf{b}$ konsisten, maka $\ldots$

## Hint

Consistency means $\mathbf{b} \in \operatorname{Coll}(A)$. The general solution is one particular solution plus the null space, whose dimension is $n - \operatorname{rank}(A)$.

## Solution

The matrix $A$ has $n = 7$ columns and rank $r = 4$, so by the rank-nullity theorem

$$\operatorname{nulitas}(A) = 7 - 4 = 3.$$

Because $A\mathbf{x} = \mathbf{b}$ is consistent, there is a particular solution $\mathbf{x}_p$, and the full solution set is

$$\mathbf{x} = \mathbf{x}_p + \operatorname{Null}(A),$$

an affine set whose direction space has dimension $3$. Hence the general solution contains

$$n - r = 3 \text{ parameter bebas}$$

and there are infinitely many solutions (the system is underdetermined: $7$ unknowns, $5$ equations, and even fewer independent equations, $r = 4$).

Equivalently: $\mathbf{b}$ lies in the column space of $A$, and $\operatorname{rank}(A) = \operatorname{rank}([A \mid \mathbf{b}]) = 4$. Note that $A\mathbf{x} = \mathbf{b}$ is not automatically consistent for every $\mathbf{b} \in \mathbb{R}^{5}$, because $\operatorname{Coll}(A)$ has dimension $4 < 5$. If $\mathbf{b} \notin \operatorname{Coll}(A)$, the system has no solution.
