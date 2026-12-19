---
id: "dm2-slides-01-teori-bilangan-part-1-220831-q08"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 1)"
paper_slug: "dm2-slides-01-teori-bilangan-part-1-220831"
question_number: 8
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-1-220831-q08.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 1) 220831.pdf (p. 44)"
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 1) 220831.pdf (p. 45)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220831."
  - "Page 45 restates the hexadecimal task with the typo \"expansi\" and carries out the division."
---

## Problem

Carilah ekspansi oktal dari $(1705)_{10}$!

Carilah ekspansi biner dari $(9009)_{10}$!

Carilah ekspansi heksadesimal dari $(331771)_{10}$!

## Hint

Repeatedly divide by the target base and read the remainders from the last to the first.

## Solution

Repeated division by $8$:
$$1705 = 8 \cdot 213 + 1, \quad 213 = 8 \cdot 26 + 5, \quad 26 = 8 \cdot 3 + 2, \quad 3 = 8 \cdot 0 + 3.$$
Reading the remainders upward gives $(1705)_{10} = (3251)_8$.

Repeated division by $2$:
$$9009 = 2 \cdot 4504 + 1, \quad 4504 = 2 \cdot 2252 + 0, \quad 2252 = 2 \cdot 1126 + 0, \quad 1126 = 2 \cdot 563 + 0,$$
$$563 = 2 \cdot 281 + 1, \quad 281 = 2 \cdot 140 + 1, \quad 140 = 2 \cdot 70 + 0, \quad 70 = 2 \cdot 35 + 0,$$
$$35 = 2 \cdot 17 + 1, \quad 17 = 2 \cdot 8 + 1, \quad 8 = 2 \cdot 4 + 0, \quad 4 = 2 \cdot 2 + 0, \quad 2 = 2 \cdot 1 + 0, \quad 1 = 2 \cdot 0 + 1.$$
Reading the remainders upward gives $(9009)_{10} = (10001100110001)_2$.

Repeated division by $16$:
$$331771 = 16 \cdot 20735 + 11, \quad 20735 = 16 \cdot 1295 + 15, \quad 1295 = 16 \cdot 80 + 15,$$
$$80 = 16 \cdot 5 + 0, \quad 5 = 16 \cdot 0 + 5.$$
With $B$ for $11$ and $F$ for $15$, the remainders read upward give $(331771)_{10} = (50FFB)_{16}$.