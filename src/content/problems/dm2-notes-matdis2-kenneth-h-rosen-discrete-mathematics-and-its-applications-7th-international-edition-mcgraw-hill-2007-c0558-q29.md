---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q29"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 29
question_label: "Exercise 29"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q29.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use generating functions to find the number of ways to make change for \$100 using

a) \$10, \$20, and \$50 bills.

b) \$5, \$10, \$20, and \$50 bills.

c) \$5, \$10, \$20, and \$50 bills if at least one bill of each denomination is used.

d) \$5, \$10, and \$20 bills if at least one and no more than four of each denomination is used.

## Hint

Work in units of the smallest bill: the coefficient of $x^{100}$ (or $x^{20}$ in units of \$5) in a product of $1/(1 - x^d)$ factors, restricting ranges where required.

## Solution

a) $10a + 20b + 50c = 100$, that is, $a + 2b + 5c = 10$: $c = 0$ gives $6$ choices, $c = 1$ gives $3$, $c = 2$ gives $1$, for a total of $10$.

b) $5a + 10b + 20c + 50d = 100$, that is, $a + 2b + 4c + 10d = 20$. Counting by $d$: $d = 0$ gives $36$, $d = 1$ gives $12$, $d = 2$ gives $1$, for a total of $49$.

c) Use one bill of each: the remaining $100 - 85 = 15$ dollars must be formed from \$5, \$10, \$20 and \$50 bills, that is, $a' + 2b' + 4c' + 10d' = 3$. The solutions are $a' = 3$ and $(a', b') = (1, 1)$, so there are $2$ ways.

d) With $1 \le a, b, c \le 4$ and $5a + 10b + 20c = 100$, that is, $a + 2b + 4c = 20$: $c = 2$ gives $(a, b) = (4, 4)$, $c = 3$ gives $(4, 2), (2, 3)$, $c = 4$ gives $(2, 1)$, for a total of $4$.
