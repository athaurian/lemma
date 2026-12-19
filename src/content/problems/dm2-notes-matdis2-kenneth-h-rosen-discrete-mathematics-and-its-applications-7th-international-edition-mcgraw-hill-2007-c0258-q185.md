---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q185"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 35
question_label: "35"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

35. Use Fermat's little theorem to show that if $p$ is prime and $p \nmid a$, then $a^{p-2}$ is an inverse of $a$ modulo $p$.

## Hint

Multiply $a^{p-2}$ by $a$ and apply $a^{p-1} \equiv 1$.

## Solution

By Fermat's little theorem, $a^{p-1} \equiv 1 \pmod p$ when $p \nmid a$. Hence
$$a \cdot a^{p-2} = a^{p-1} \equiv 1 \pmod p,$$
which is exactly the definition of an inverse: $a^{p-2}$ is the inverse of $a$ modulo $p$.
