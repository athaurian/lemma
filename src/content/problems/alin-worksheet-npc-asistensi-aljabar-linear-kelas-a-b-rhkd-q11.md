---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd-q11"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-4 (Kelas A & B, RHKD)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd"
question_number: 11
question_label: "NO 11"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "Benar"
    text: "Benar"
  - key: "Salah"
    text: "Salah"
correct_choice: "Salah"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A & B (RHKD).pdf (pp. 21-22)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

DI $\mathbb{R}^3$, $W$ = himpunan semua vektor pada sumbu $x$, maka $W$ ortogonal complement adalah himpuan semua vektor pada sumbu-$z$ dan sumbu-$y$

## Hint

A vector is orthogonal to the $x$-axis when its dot product with every vector $(t,0,0)$ is zero. Which coordinate does that condition constrain?

## Solution

**Salah.**

$W$ is the $x$-axis, so $W = \{(t,0,0) : t \in \mathbb{R}\}$. A vector $v = (x,y,z)$ lies in $W^{\perp}$ exactly when
$$\langle v, (t,0,0)\rangle = tx = 0 \quad \text{for every } t \in \mathbb{R},$$
which requires $x = 0$. Therefore
$$W^{\perp} = \{(0,y,z) : y,z \in \mathbb{R}\},$$
the whole $yz$-plane, not the union of the $y$-axis and the $z$-axis. For example, $(0,1,1)$ lies in $W^{\perp}$ but on neither axis.
