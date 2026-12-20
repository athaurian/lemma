---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 0
question_label: "e"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 109)"
rubric_files: []
has_diagram: false
---
## Problem

TF. In parts (a)-(e) determine whether the statement is true or false, and justify your answer.

(e) Given any $n$ points in the $xy$-plane, there is a unique polynomial of degree $n - 1$ or less whose graph passes through those points.

## Hint

What happens if two points share the same $x$-coordinate?

## Solution

**False.** Theorem 1.9.1 requires the $n$ points to have distinct $x$-coordinates. With repeated $x$-coordinates no such polynomial exists: the points $(0,0)$ and $(0,1)$ cannot both lie on the graph of one polynomial, because a polynomial takes only one value at $x = 0$.
