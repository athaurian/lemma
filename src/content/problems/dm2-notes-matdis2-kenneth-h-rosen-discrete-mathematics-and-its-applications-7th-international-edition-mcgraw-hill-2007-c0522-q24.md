---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q24"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 24
question_label: "Exercise 24"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q24.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 532)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a recurrence relation for the number of bit sequences of length $n$ with an even number of 0s.

## Hint

Append a 1 to an even string, or a 0 to an odd string of length $n - 1$.

## Solution

Let $a_n$ be the number of bit strings of length $n$ with an even number of 0s. Appending 1 to an even string keeps the count even ($a_{n-1}$ strings), and appending 0 to an odd string makes it even. There are $2^{n-1} - a_{n-1}$ odd strings of length $n - 1$. Hence
$$a_n = a_{n-1} + (2^{n-1} - a_{n-1}) = 2^{n-1},$$
so $a_n = 2a_{n-1}$ for $n \ge 2$, with $a_1 = 1$.
