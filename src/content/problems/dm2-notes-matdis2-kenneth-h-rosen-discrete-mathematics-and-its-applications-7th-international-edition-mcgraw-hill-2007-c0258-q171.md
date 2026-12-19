---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q171"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 21
question_label: "21"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q171.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

21. Use the construction in the proof of the Chinese remainder theorem to find all solutions to the system of congruences $x \equiv 1 \pmod 2$, $x \equiv 2 \pmod 3$, $x \equiv 3 \pmod 5$, and $x \equiv 4 \pmod{11}$.

## Hint

The cofactors are $M_i = 330/m_i$ for each of the four moduli.

## Solution

The moduli are pairwise relatively prime and $m = 2 \cdot 3 \cdot 5 \cdot 11 = 330$. The cofactors are
$$M_1 = 165,\ M_2 = 110,\ M_3 = 66,\ M_4 = 30.$$
Their inverses modulo $2, 3, 5, 11$ are respectively
$$1,\ 2,\ 1,\ 7$$
(indeed $110 \equiv 2$ and $2 \cdot 2 = 4 \equiv 1 \pmod 3$, while $30 \equiv 8$ and $8 \cdot 7 = 56 \equiv 1 \pmod{11}$). Hence
$$x \equiv 1 \cdot 165 \cdot 1 + 2 \cdot 110 \cdot 2 + 3 \cdot 66 \cdot 1 + 4 \cdot 30 \cdot 7 = 165 + 440 + 198 + 840 = 1643 \pmod{330},$$
that is, $x \equiv 323 \pmod{330}$. Substituting $x = 323$ into each of the four congruences gives a true statement.
