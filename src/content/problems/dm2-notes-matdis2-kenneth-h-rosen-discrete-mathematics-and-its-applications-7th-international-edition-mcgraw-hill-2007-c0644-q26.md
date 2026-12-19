---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q26"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 26
question_label: "9.6 #26"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q26.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 652 / book p. 631)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 25–27 list all ordered pairs in the partial ordering with the accompanying Hasse diagram.

26.

![Hasse diagram of Exercise 26: a below b and c, b below d and e, and c below d](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q26-fig1.svg)

## Hint

Read off the covering relation from the edges, then close it: a pair belongs to the ordering when there is a path upward from the first element to the second, and every element is related to itself.

## Solution

The covering relation is $b$ over $a$, $c$ over $a$, $d$ over $b$, $e$ over $b$, and $d$ over $c$. Taking the reflexive transitive closure gives

$$\{(a, a), (b, b), (c, c), (d, d), (e, e), (a, b), (a, c), (a, d), (a, e), (b, d), (b, e), (c, d)\}.$$
