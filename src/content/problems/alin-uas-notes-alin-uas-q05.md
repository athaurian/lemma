---
id: "alin-uas-notes-alin-uas-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 5
question_label: "Latihan (3)"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-notes-alin-uas-q05.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

$W$ adalah garis $y = -x$ pada sistem koordinat bidang $R^2$. Tentukan $W^{\perp}$.

## Hint

A direction vector of $W$ is $(-1, 1)$. A vector $(a, b)$ lies in $W^{\perp}$ exactly when its dot product with that direction vector is zero.

## Solution

The line $W = \{(t, -t) : t \in \mathbb{R}\}$ has direction vector $(-1, 1)$. A vector $(a, b)$ belongs to $W^{\perp}$ exactly when
$$\langle (a, b), (-1, 1) \rangle = -a + b = 0,$$
that is, when $b = a$. Hence
$$W^{\perp} = \{(a, a) : a \in \mathbb{R}\},$$
the line $y = x$ through the origin, perpendicular to $y = -x$.

As a check, the dimensions add up: $\dim W + \dim W^{\perp} = 1 + 1 = 2 = \dim \mathbb{R}^2$.