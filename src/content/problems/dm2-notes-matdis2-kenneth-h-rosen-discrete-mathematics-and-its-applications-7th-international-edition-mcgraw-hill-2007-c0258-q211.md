---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q211"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 61
question_label: "61"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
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

61. Show that if $p$ is an odd prime and $a$ and $b$ are integers with $a \equiv b \pmod p$, then
$$\left(\frac{a}{p}\right) = \left(\frac{b}{p}\right).$$

## Hint

The congruence $x^2 \equiv a$ is solvable exactly when $x^2 \equiv b$ is.

## Solution

Since $a \equiv b \pmod p$, for every integer $x$ we have $x^2 \equiv a \pmod p$ if and only if $x^2 \equiv b \pmod p$. Hence the congruence $x^2 \equiv a$ has a solution exactly when $x^2 \equiv b$ has one, and both numbers are either quadratic residues or nonresidues (assuming they are not divisible by $p$, since when $p \mid a$ we also have $p \mid b$ and the Legendre symbol is undefined for both). Therefore the Legendre symbols agree.
