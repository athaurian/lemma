---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q21"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 21
question_label: "Exercise 21"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q21.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 532)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find the recurrence relation satisfied by $R_n$, where $R_n$ is the number of regions that a plane is divided into by $n$ lines, if no two of the lines are parallel and no three of the lines go through the same point.

b) Find $R_n$ using iteration.

## Hint

The $n$-th line is cut by the previous $n - 1$ lines into $n$ pieces, and each piece creates one new region.

## Solution

a) With $n - 1$ lines in general position, adding the $n$-th line creates $n$ new regions (the line is split into $n$ segments by the other lines, and each segment splits an existing region). Hence
$$R_n = R_{n-1} + n \quad \text{for } n \ge 1,$$
with $R_0 = 1$.

b) Iterating,
$$R_n = R_0 + 1 + 2 + \cdots + n = 1 + \frac{n(n+1)}{2}.$$
