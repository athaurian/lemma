---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 2
question_label: "Exercise 2"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 570 / book p. 549)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the generating function for the finite sequence $1, 4, 16, 64, 256$.

## Hint

The terms are consecutive powers of $4$, so the polynomial is a truncated geometric series in $4x$.

## Solution

The terms are $(4x)^k$ for $k = 0, 1, 2, 3, 4$, so

$$G(x) = 1 + 4x + 16x^2 + 64x^3 + 256x^4 = \sum_{k=0}^{4} (4x)^k.$$

By the finite geometric sum formula,

$$G(x) = \frac{1 - (4x)^5}{1 - 4x} = \frac{1 - 1024x^5}{1 - 4x}.$$
