---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q030"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 30
question_label: "30"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q030.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 266)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

30. Find each of these values.

a) $(177 \bmod 31 + 270 \bmod 31) \bmod 31$

b) $(177 \bmod 31 \cdot 270 \bmod 31) \bmod 31$

## Hint

Reduce the factors first, combine, then reduce again.

## Solution

$177 = 31 \cdot 5 + 22$ and $270 = 31 \cdot 8 + 22$, so both residues are 22.

a) $(22 + 22) \bmod 31 = 44 \bmod 31 = 13$.

b) $(22 \cdot 22) \bmod 31 = 484 \bmod 31 = 19$.
