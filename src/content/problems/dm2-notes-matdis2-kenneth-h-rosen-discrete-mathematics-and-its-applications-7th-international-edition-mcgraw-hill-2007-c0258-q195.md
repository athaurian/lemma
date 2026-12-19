---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q195"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 45
question_label: "45"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q195.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

45. Show that 2047 is a strong pseudoprime to the base 2 by showing that it passes Miller's test to the base 2, but is composite.

## Hint

$2047 = 23 \cdot 89$ and $2046 = 2 \cdot 1023$.

## Solution

Compositeness: $2047 = 23 \cdot 89$.

Miller's test to the base 2: $n - 1 = 2046 = 2^1 \cdot 1023$, so $s = 1$ and $t = 1023$. Because $2047 = 2^{11} - 1$, we have $2^{11} \equiv 1 \pmod{2047}$, and $1023 = 11 \cdot 93$, hence
$$2^{1023} = (2^{11})^{93} \equiv 1 \pmod{2047}.$$
The first condition $b^t \equiv 1 \pmod n$ holds, so 2047 passes Miller's test to the base 2 while being composite. It is a strong pseudoprime to the base 2.
