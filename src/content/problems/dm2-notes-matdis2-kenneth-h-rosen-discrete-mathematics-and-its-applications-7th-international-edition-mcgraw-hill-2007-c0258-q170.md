---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q170"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 20
question_label: "20"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q170.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

20. Use the construction in the proof of the Chinese remainder theorem to find all solutions to the system of congruences $x \equiv 2 \pmod 3$, $x \equiv 1 \pmod 4$, and $x \equiv 3 \pmod 5$.

## Hint

With $m = 60$, use $M_1 = 20$, $M_2 = 15$, $M_3 = 12$ and invert each modulo its own modulus.

## Solution

The moduli are pairwise relatively prime and $m = 3 \cdot 4 \cdot 5 = 60$. Set
$$M_1 = m/3 = 20, \quad M_2 = m/4 = 15, \quad M_3 = m/5 = 12.$$
Inverses: $20 \equiv 2 \pmod 3$ has inverse 2; $15 \equiv 3 \pmod 4$ has inverse 3; $12 \equiv 2 \pmod 5$ has inverse 3. Hence
$$x \equiv 2 \cdot 20 \cdot 2 + 1 \cdot 15 \cdot 3 + 3 \cdot 12 \cdot 3 = 80 + 45 + 108 = 233 \pmod{60},$$
that is, $x \equiv 53 \pmod{60}$. Substituting $x = 53$ into each of the three congruences gives a true statement.
