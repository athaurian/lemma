---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q184"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 34
question_label: "34"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q184.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

34. Use Fermat's little theorem to find $23^{1002} \bmod 41$.

## Hint

$23^{40} \equiv 1 \pmod{41}$ and $1002 = 25 \cdot 40 + 2$.

## Solution

Since 41 is prime and $41 \nmid 23$, Fermat gives $23^{40} \equiv 1 \pmod{41}$. As $1002 = 25 \cdot 40 + 2$,
$$23^{1002} \equiv 23^2 = 529 = 12 \cdot 41 + 37 \equiv 37 \pmod{41}.$$
