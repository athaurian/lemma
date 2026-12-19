---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q099"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 52
question_label: "52"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q099.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

52. Multiply $(1110)_2$ and $(1010)_2$ by working through each step of the algorithm for multiplication given in the text.

## Hint

Form a partial product for each bit of the multiplier, shift it left by that bit's position, and add.

## Solution

The multiplier is $(1010)_2$. Reading its bits from the right, the partial products are

| multiplier bit | shift | partial product |
| --- | --- | --- |
| 0 | 0 | 0 |
| 1 | 1 | $(11100)_2$ |
| 0 | 2 | 0 |
| 1 | 3 | $(1110000)_2$ |

Adding the nonzero partial products,
$$(11100)_2 + (1110000)_2 = (10001100)_2.$$
As a check, $14 \cdot 10 = 140 = (10001100)_2$.
