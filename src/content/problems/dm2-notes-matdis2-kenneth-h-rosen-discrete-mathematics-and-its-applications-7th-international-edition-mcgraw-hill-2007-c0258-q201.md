---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q201"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 51
question_label: "51"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

51. Express each nonnegative integer $a$ less than 15 as a pair $(a \bmod 3, a \bmod 5)$.

## Hint

Reduce each $a$ modulo 3 and modulo 5.

## Solution

| $a$ | $a \bmod 3$ | $a \bmod 5$ |
| --- | --- | --- |
| 0 | 0 | 0 |
| 1 | 1 | 1 |
| 2 | 2 | 2 |
| 3 | 0 | 3 |
| 4 | 1 | 4 |
| 5 | 2 | 0 |
| 6 | 0 | 1 |
| 7 | 1 | 2 |
| 8 | 2 | 3 |
| 9 | 0 | 4 |
| 10 | 1 | 0 |
| 11 | 2 | 1 |
| 12 | 0 | 2 |
| 13 | 1 | 3 |
| 14 | 2 | 4 |

Every pair of residues occurs exactly once, which is the Chinese remainder theorem for the moduli 3 and 5.
