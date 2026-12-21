---
id: "alin-slides-23-6a-rhkd-panjang-jarak-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - RHKD Panjang Jarak (23_6a)"
paper_slug: "alin-slides-23-6a-rhkd-panjang-jarak"
question_number: 7
question_label: "Contoh 8"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-23-6a-rhkd-panjang-jarak-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/23_6a RHKD Panjang Jarak .pdf (p. 49)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the RHKD Panjang Jarak deck. The slide prints the task but not the numeric answer."
  - "The example is numbered 8 on the slide. Examples 7 and 9 do not appear in this deck."
  - "Academic year and term are not printed on the slides."
---

## Problem

Panjang vektor

Definisi 6.4.: panjang vektor

$V$ adalah ruang hasil kali dalam dengan hasil kali dalam $\langle \mathbf{u}, \mathbf{v} \rangle$, panjang vektor $\mathbf{u}$ adalah skalar
$$\lVert \mathbf{u} \rVert = \sqrt{\langle \mathbf{u}, \mathbf{u} \rangle}$$

Contoh 8: Pada ruang hasil kali dalam $P^3$ dengan
$$\langle \mathbf{p}, \mathbf{q} \rangle = 4a_0b_0 + 2a_1b_1 + 7a_2b_2 + 3a_3b_3$$
Maka panjang $\mathbf{r} = 1 + 2x + 4x^2$

## Hint

Read off the coefficients of $\mathbf{r}$ and substitute them into $\langle \mathbf{r}, \mathbf{r} \rangle$, then take the square root.

## Solution

The polynomial $\mathbf{r} = 1 + 2x + 4x^2$ has coefficients $a_0 = 1$, $a_1 = 2$, $a_2 = 4$, and $a_3 = 0$, since it has no $x^3$ term. By the definition,
$$\langle \mathbf{r}, \mathbf{r} \rangle = 4(1)(1) + 2(2)(2) + 7(4)(4) + 3(0)(0) = 4 + 8 + 112 = 124.$$
Therefore
$$\lVert \mathbf{r} \rVert = \sqrt{124} = 2\sqrt{31}.$$
