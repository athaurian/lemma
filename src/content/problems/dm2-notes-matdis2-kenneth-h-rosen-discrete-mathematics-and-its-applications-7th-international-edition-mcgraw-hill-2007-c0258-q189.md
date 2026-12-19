---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q189"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 39
question_label: "39"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q189.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

39. a) Use Fermat's little theorem to compute $5^{2003} \bmod 7$, $5^{2003} \bmod 11$, and $5^{2003} \bmod 13$.

b) Use your results from part (a) and the Chinese remainder theorem to find $5^{2003} \bmod 1001$. (Note that $1001 = 7 \cdot 11 \cdot 13$.)

## Hint

Reduce the exponent modulo $p - 1$ for each prime $p$.

## Solution

a) $2003 = 6 \cdot 333 + 5$, so $5^{2003} \equiv 5^5 = 3125 \equiv 3 \pmod 7$.

$2003 = 10 \cdot 200 + 3$, so $5^{2003} \equiv 5^3 = 125 \equiv 4 \pmod{11}$.

$2003 = 12 \cdot 166 + 11$, so $5^{2003} \equiv 5^{11} \pmod{13}$. Since $5^2 = 25 \equiv -1 \pmod{13}$, $5^{11} = (5^2)^5 \cdot 5 \equiv (-1)^5 \cdot 5 = -5 \equiv 8 \pmod{13}$.

b) Solve $x \equiv 3 \pmod 7$, $x \equiv 4 \pmod{11}$, $x \equiv 8 \pmod{13}$. The solution is
$$x \equiv 983 \pmod{1001},$$
and indeed $983 - 3 = 980$ is a multiple of 7, $983 - 4 = 979 = 89 \cdot 11$, and $983 - 8 = 975 = 75 \cdot 13$.
