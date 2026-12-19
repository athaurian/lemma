---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q183"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 33
question_label: "33"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q183.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

33. Use Fermat's little theorem to find $7^{121} \bmod 13$.

## Hint

$7^{12} \equiv 1 \pmod{13}$ and $121 = 10 \cdot 12 + 1$.

## Solution

Since 13 is prime and $13 \nmid 7$, Fermat's little theorem gives $7^{12} \equiv 1 \pmod{13}$. As $121 = 10 \cdot 12 + 1$,
$$7^{121} = (7^{12})^{10} \cdot 7 \equiv 7 \pmod{13}.$$
