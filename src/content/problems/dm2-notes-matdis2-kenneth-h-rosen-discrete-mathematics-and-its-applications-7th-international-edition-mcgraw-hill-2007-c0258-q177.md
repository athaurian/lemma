---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q177"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 27
question_label: "27"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q177.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

27. Find all solutions, if any, to the system of congruences $x \equiv 7 \pmod 9$, $x \equiv 4 \pmod{12}$, and $x \equiv 16 \pmod{21}$.

## Hint

Reduce modulo the shared factors 3 and check consistency first.

## Solution

Modulo 3 every congruence reads $x \equiv 1$: $7 \equiv 1 \pmod 3$, $4 \equiv 1$, $16 \equiv 1$. So the system is consistent.

Take $x = 16 + 21k$. From $x \equiv 4 \pmod{12}$: $16 + 21k \equiv 4$, so $4 + 9k \equiv 4$, $9k \equiv 0 \pmod{12}$, that is, $3k \equiv 0 \pmod 4$, hence $k \equiv 0 \pmod 4$. Write $k = 4t$, so $x = 16 + 84t$.

From $x \equiv 7 \pmod 9$: $16 + 84t \equiv 7$, so $7 + 3t \equiv 7$, $3t \equiv 0 \pmod 9$, hence $t \equiv 0 \pmod 3$. Write $t = 3u$, so $x = 16 + 252u$.

Hence
$$x \equiv 16 \pmod{252}.$$
