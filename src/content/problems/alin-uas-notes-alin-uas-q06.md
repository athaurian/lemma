---
id: "alin-uas-notes-alin-uas-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 6
question_label: "Latihan (4)"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-notes-alin-uas-q06.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $W$ adalah bidang-YZ pada sistem koordinat ruang $R^3$. Tentukan $W^{\perp}$.

## Hint

The $YZ$-plane consists of the vectors $(0, y, z)$. Find all $(x, y, z)$ whose dot product with both $(0, 1, 0)$ and $(0, 0, 1)$ is zero.

## Solution

The $YZ$-plane is
$$W = \{(0, y, z) : y, z \in \mathbb{R}\} = \operatorname{span}\{(0,1,0),\,(0,0,1)\}.$$
A vector $(x, y, z)$ is orthogonal to $W$ exactly when it is orthogonal to both spanning vectors:
$$\langle (x,y,z), (0,1,0) \rangle = y = 0, \qquad \langle (x,y,z), (0,0,1) \rangle = z = 0.$$
Hence
$$W^{\perp} = \{(x, 0, 0) : x \in \mathbb{R}\},$$
the $x$-axis (sumbu-$x$).

As a check, $\dim W + \dim W^{\perp} = 2 + 1 = 3 = \dim \mathbb{R}^3$.