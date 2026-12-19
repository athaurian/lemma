---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 1
question_label: "Exercise 1"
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

Find the generating function for the finite sequence $2, 2, 2, 2, 2, 2$.

## Hint

A finite sequence is extended with zeros, so its generating function is the polynomial whose coefficients are the six terms.

## Solution

The generating function is

$$G(x) = 2 + 2x + 2x^2 + 2x^3 + 2x^4 + 2x^5 = 2\,(1 + x + x^2 + x^3 + x^4 + x^5).$$

Using $1 + x + \cdots + x^5 = (1 - x^6)/(1 - x)$,

$$G(x) = 2\,\frac{1 - x^6}{1 - x} = \frac{2 - 2x^6}{1 - x}.$$
