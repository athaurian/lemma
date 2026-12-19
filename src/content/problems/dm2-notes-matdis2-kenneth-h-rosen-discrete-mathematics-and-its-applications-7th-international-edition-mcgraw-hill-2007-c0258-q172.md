---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q172"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 22
question_label: "22"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q172.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

22. Solve the system of congruence $x \equiv 3 \pmod 6$ and $x \equiv 4 \pmod 7$ using the method of back substitution.

## Hint

Write $x = 3 + 6k$ and substitute into the second congruence.

## Solution

Let $x = 3 + 6k$. Then $3 + 6k \equiv 4 \pmod 7$, so $6k \equiv 1 \pmod 7$, that is, $-k \equiv 1$, or $k \equiv 6 \pmod 7$.

Hence $x = 3 + 6(6 + 7t) = 39 + 42t$, that is,
$$x \equiv 39 \pmod{42}.$$
Check: $39 \equiv 3 \pmod 6$ and $39 \equiv 4 \pmod 7$.
