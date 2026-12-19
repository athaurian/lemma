---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q27"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 27
question_label: "9.6 #27"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q27.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 652 / book p. 631)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 25–27 list all ordered pairs in the partial ordering with the accompanying Hasse diagram.

27.

![Hasse diagram of Exercise 27: g at the centre, above a, b, c and below d, e, f](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q27-fig1.svg)

## Hint

Every lower vertex is below every upper vertex through $g$, so the ordering has two layers around $g$: $\{a, b, c\}$ below $g$ below $\{d, e, f\}$. Add all such pairs plus the loops.

## Solution

The covering relation is $g$ over each of $a, b, c$ and each of $d, e, f$ over $g$. Taking the reflexive transitive closure gives

$$\begin{aligned} &\{(a, a), (b, b), (c, c), (d, d), (e, e), (f, f), (g, g), \\ &(a, g), (b, g), (c, g), (g, d), (g, e), (g, f), \\ &(a, d), (a, e), (a, f), (b, d), (b, e), (b, f), (c, d), (c, e), (c, f)\}. \end{aligned}$$
