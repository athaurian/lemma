---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q210"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 60
question_label: "60"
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

60. Show that if $p$ is an odd prime, then there are exactly $(p - 1)/2$ quadratic residues of $p$ among the integers $1, 2, \ldots, p - 1$.

## Hint

The map $x \mapsto x^2 \bmod p$ on the nonzero residues is two-to-one.

## Solution

Consider the map $f(x) = x^2 \bmod p$ on $X = \{1, 2, \ldots, p-1\}$. Its image is exactly the set of quadratic residues. By Exercise 59, every value in the image has exactly two preimages $x$ and $p - x$. Hence
$$|X| = p - 1 = 2 \cdot (\text{number of residues}),$$
so the number of quadratic residues is $(p - 1)/2$.
