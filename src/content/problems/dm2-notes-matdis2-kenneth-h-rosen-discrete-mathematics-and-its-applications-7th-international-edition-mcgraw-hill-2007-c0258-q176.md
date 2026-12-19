---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q176"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 26
question_label: "26"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q176.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

26. Find all solutions, if any, to the system of congruences $x \equiv 5 \pmod 6$, $x \equiv 3 \pmod{10}$, and $x \equiv 8 \pmod{15}$.

## Hint

The moduli are not pairwise relatively prime. Reduce each congruence modulo the common factors 2, 3, 5 and check consistency.

## Solution

Reduce each congruence:

- $x \equiv 5 \pmod 6$ gives $x \equiv 1 \pmod 2$ and $x \equiv 2 \pmod 3$.
- $x \equiv 3 \pmod{10}$ gives $x \equiv 1 \pmod 2$ and $x \equiv 3 \pmod 5$.
- $x \equiv 8 \pmod{15}$ gives $x \equiv 2 \pmod 3$ and $x \equiv 3 \pmod 5$.

The reductions agree, so the system is consistent. Combining $x \equiv 2 \pmod 3$ and $x \equiv 3 \pmod 5$ gives $x \equiv 8 \pmod{15}$, and the parity condition $x \equiv 1 \pmod 2$ then gives
$$x \equiv 23 \pmod{30}.$$
Check: $23 \equiv 5 \pmod 6$, $23 \equiv 3 \pmod{10}$, $23 \equiv 8 \pmod{15}$.
