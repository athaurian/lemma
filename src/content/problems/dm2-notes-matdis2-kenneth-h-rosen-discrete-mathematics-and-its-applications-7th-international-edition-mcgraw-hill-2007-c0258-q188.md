---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q188"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 38
question_label: "38"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q188.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

38. a) Use Fermat's little theorem to compute $3^{302} \bmod 5$, $3^{302} \bmod 7$, and $3^{302} \bmod 11$.

b) Use your results from part (a) and the Chinese remainder theorem to find $3^{302} \bmod 385$. (Note that $385 = 5 \cdot 7 \cdot 11$.)

## Hint

Reduce the exponent modulo $p - 1$ for each prime $p$.

## Solution

a) $302 = 4 \cdot 75 + 2$, so $3^{302} \equiv 3^2 = 9 \equiv 4 \pmod 5$.

$302 = 6 \cdot 50 + 2$, so $3^{302} \equiv 9 \equiv 2 \pmod 7$.

$302 = 10 \cdot 30 + 2$, so $3^{302} \equiv 9 \pmod{11}$.

b) Solve $x \equiv 4 \pmod 5$, $x \equiv 2 \pmod 7$, $x \equiv 9 \pmod{11}$. The solution is
$$x \equiv 9 \pmod{385},$$
which indeed satisfies $9 \equiv 4 \pmod 5$, $9 \equiv 2 \pmod 7$, and $9 \equiv 9 \pmod{11}$.
