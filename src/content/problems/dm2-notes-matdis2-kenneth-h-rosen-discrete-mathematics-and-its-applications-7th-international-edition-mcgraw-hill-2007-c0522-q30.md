---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q30"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 30
question_label: "Exercise 30"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q30.py"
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

a) Write out all the ways the product $x_0 \cdot x_1 \cdot x_2 \cdot x_3 \cdot x_4$ can be parenthesized to determine the order of multiplication.

b) Use the recurrence relation developed in Example 5 to calculate $C_4$, the number of ways to parenthesize the product of five numbers so as to determine the order of multiplication. Verify that you listed the correct number of ways in part (a).

c) Check your result in part (b) by finding $C_4$, using the closed formula for $C_n$ mentioned in the solution of Example 5.

## Hint

The recurrence is $C_n = \sum_{k=0}^{n-1} C_k C_{n-k-1}$ with $C_0 = C_1 = 1$, and the closed formula is $C_n = \binom{2n}{n}/(n+1)$.

## Solution

a) The 14 parenthesizations are:

1. $(x_0 \cdot (x_1 \cdot (x_2 \cdot (x_3 \cdot x_4))))$
2. $(x_0 \cdot (x_1 \cdot ((x_2 \cdot x_3) \cdot x_4)))$
3. $(x_0 \cdot ((x_1 \cdot x_2) \cdot (x_3 \cdot x_4)))$
4. $(x_0 \cdot ((x_1 \cdot (x_2 \cdot x_3)) \cdot x_4))$
5. $(x_0 \cdot (((x_1 \cdot x_2) \cdot x_3) \cdot x_4))$
6. $((x_0 \cdot x_1) \cdot (x_2 \cdot (x_3 \cdot x_4)))$
7. $((x_0 \cdot x_1) \cdot ((x_2 \cdot x_3) \cdot x_4))$
8. $((x_0 \cdot (x_1 \cdot x_2)) \cdot (x_3 \cdot x_4))$
9. $(((x_0 \cdot x_1) \cdot x_2) \cdot (x_3 \cdot x_4))$
10. $((x_0 \cdot (x_1 \cdot (x_2 \cdot x_3))) \cdot x_4)$
11. $((x_0 \cdot ((x_1 \cdot x_2) \cdot x_3)) \cdot x_4)$
12. $(((x_0 \cdot x_1) \cdot (x_2 \cdot x_3)) \cdot x_4)$
13. $(((x_0 \cdot (x_1 \cdot x_2)) \cdot x_3) \cdot x_4)$
14. $((((x_0 \cdot x_1) \cdot x_2) \cdot x_3) \cdot x_4)$

b) $C_4 = C_0C_3 + C_1C_2 + C_2C_1 + C_3C_0 = 5 + 2 + 2 + 5 = 14$, matching the 14 products listed in part (a).

c) $\binom{8}{4}/5 = 70/5 = 14$.
