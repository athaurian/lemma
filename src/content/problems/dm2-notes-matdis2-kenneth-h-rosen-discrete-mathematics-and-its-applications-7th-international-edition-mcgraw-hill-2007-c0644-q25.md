---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q25"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 25
question_label: "9.6 #25"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q25.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 652 / book p. 631)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 25–27 list all ordered pairs in the partial ordering with the accompanying Hasse diagram.

25.

![Hasse diagram of Exercise 25: a below b, and b below both c and d](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q25-fig1.svg)

## Hint

A Hasse diagram displays only the covering relation. The partial ordering itself is the reflexive transitive closure of the drawn edges, so add every loop and every pair obtained by following two or more edges upward.

## Solution

The covering relation is $b$ over $a$, $c$ over $b$, and $d$ over $b$. Taking the reflexive transitive closure gives

$$\{(a, a), (b, b), (c, c), (d, d), (a, b), (b, c), (b, d), (a, c), (a, d)\}.$$
