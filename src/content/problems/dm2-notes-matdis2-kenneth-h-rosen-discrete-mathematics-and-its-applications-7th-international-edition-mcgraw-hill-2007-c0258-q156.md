---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q156"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 6
question_label: "6"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q156.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 305)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

6. Find an inverse of $a$ modulo $m$ for each of these pairs of relatively prime integers using the method followed in Example 2.

a) $a = 2$, $m = 17$

b) $a = 34$, $m = 89$

c) $a = 144$, $m = 233$

d) $a = 200$, $m = 1001$

## Hint

Use the Euclidean algorithm and back-substitution.

## Solution

a) $17 = 8 \cdot 2 + 1$, hence $1 = 17 - 8 \cdot 2$ and the inverse is $-8 \equiv 9 \pmod{17}$.

b) The Euclidean algorithm gives $1 = 55 \cdot 34 - 21 \cdot 89$, hence the inverse is 55.

c) The Euclidean algorithm gives $1 = 89 \cdot 144 - 55 \cdot 233$, hence the inverse is 89.

d) The Euclidean algorithm gives $1 = 996 \cdot 200 - 199 \cdot 1001$, hence the inverse is 996 (that is, $-5 \pmod{1001}$).
