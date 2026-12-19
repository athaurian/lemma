---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q214"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 64
question_label: "64"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

64. Show that if $p$ is an odd prime, then $-1$ is a quadratic residue of $p$ if $p \equiv 1 \pmod 4$, and $-1$ is not a quadratic residue of $p$ if $p \equiv 3 \pmod 4$. [Hint: Use Exercise 62.]

## Hint

$(-1)^{(p-1)/2}$ equals 1 when $(p-1)/2$ is even.

## Solution

By Euler's criterion (Exercise 62) with $a = 1$ and multiplicativity, or directly for $a \equiv -1$:
$$\left(\frac{-1}{p}\right) \equiv (-1)^{(p-1)/2} \pmod p.$$
If $p \equiv 1 \pmod 4$, then $(p-1)/2$ is even, hence $(-1)^{(p-1)/2} = 1$ and $-1$ is a quadratic residue.

If $p \equiv 3 \pmod 4$, then $(p-1)/2$ is odd, hence $(-1)^{(p-1)/2} = -1$ and $-1$ is a nonresidue.
