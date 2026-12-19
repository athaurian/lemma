---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q209"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 59
question_label: "59"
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

59. Show that if $p$ is an odd prime and $a$ is an integer not divisible by $p$, then the congruence $x^2 \equiv a \pmod p$ has either no solutions or exactly two incongruent solutions modulo $p$.

## Hint

If $x$ is a solution, then so is $-x$, and $x \not\equiv -x$ because $p$ is odd.

## Solution

If there is no solution, we are done. Suppose $x$ is a solution of $x^2 \equiv a \pmod p$. Then $(-x)^2 = x^2 \equiv a$, so $-x$ is also a solution. They are incongruent: $x \equiv -x$ would give $2x \equiv 0$, hence $p \mid x$ (as $p$ is odd), hence $p \mid a$, contrary to the hypothesis.

There are no others: if $y^2 \equiv x^2 \pmod p$, then $p \mid (y - x)(y + x)$. Since $p$ is prime, $y \equiv x$ or $y \equiv -x \pmod p$. Hence exactly two incongruent solutions.
