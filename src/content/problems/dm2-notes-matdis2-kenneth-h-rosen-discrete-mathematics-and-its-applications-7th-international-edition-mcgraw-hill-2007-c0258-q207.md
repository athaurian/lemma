---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q207"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 57
question_label: "57"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q207.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

57. Write out a table of discrete logarithms modulo 17 with respect to the primitive root 3.

## Hint

List the powers $3^e \bmod 17$ for $e = 0, 1, \ldots, 15$ and read the table backwards.

## Solution

The powers of 3 modulo 17 are $3^0 = 1$, then $3, 9, 10, 13, 5, 15, 11, 16, 14, 8, 7, 4, 12, 2, 6$. Hence $\log_3 a = e$ for:

| $a$ | $\log_3 a$ |
| --- | --- |
| 1 | 0 |
| 2 | 14 |
| 3 | 1 |
| 4 | 12 |
| 5 | 5 |
| 6 | 15 |
| 7 | 11 |
| 8 | 10 |
| 9 | 2 |
| 10 | 3 |
| 11 | 7 |
| 12 | 13 |
| 13 | 4 |
| 14 | 9 |
| 15 | 6 |
| 16 | 8 |

For example $3^{14} = 2$, so $\log_3 2 = 14$, and $3^1 = 3$, so $\log_3 3 = 1$.
