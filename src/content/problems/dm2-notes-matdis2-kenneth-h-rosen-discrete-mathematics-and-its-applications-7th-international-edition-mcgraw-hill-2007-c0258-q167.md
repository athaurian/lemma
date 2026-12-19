---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q167"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 17
question_label: "17"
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

17. Show that if $p$ is prime, the only solutions of $x^2 \equiv 1 \pmod p$ are integers $x$ such that $x \equiv 1 \pmod p$ or $x \equiv -1 \pmod p$.

## Hint

Factor $x^2 - 1 = (x - 1)(x + 1)$ and use that $p$ is prime.

## Solution

If $x^2 \equiv 1 \pmod p$, then $p \mid (x^2 - 1) = (x - 1)(x + 1)$. Since $p$ is prime, $p \mid (x - 1)$ or $p \mid (x + 1)$, that is, $x \equiv 1$ or $x \equiv -1 \pmod p$. Both values satisfy $x^2 \equiv 1$.
