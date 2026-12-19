---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q31"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 31
question_label: "Exercise 31"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q31.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 533)"
rubric_files: []
references:
  - kind: example
    label: "Example 5"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 527
    excerpt: >-
      The recurrence relation $C_{n} = C_{0}C_{n-1} + C_{1}C_{n-2} + \cdots + C_{n-2}C_{1} + C_{n-1}C_{0} = \sum_{k=0}^{n-1} C_{k}C_{n-k-1}$, with $C_0 = C_1 = 1$.
has_diagram: false
has_illegible: false
---

## Problem

a) Use the recurrence relation developed in Example 5 to determine $C_5$, the number of ways to parenthesize the product of six numbers so as to determine the order of multiplication.

b) Check your result with the closed formula for $C_5$ mentioned in the solution of Example 5.

## Hint

Split on the position of the final multiplication and use $C_0 = C_1 = 1$.

## Solution

a) With $C_0 = C_1 = 1$, $C_2 = 2$, $C_3 = 5$, $C_4 = 14$,
$$C_5 = C_0C_4 + C_1C_3 + C_2C_2 + C_3C_1 + C_4C_0 = 14 + 5 + 4 + 5 + 14 = 42.$$

b) $\binom{10}{5}/6 = 252/6 = 42$.
