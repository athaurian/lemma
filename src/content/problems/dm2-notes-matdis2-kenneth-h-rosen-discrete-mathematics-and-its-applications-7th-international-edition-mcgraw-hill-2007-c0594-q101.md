---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q101"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 101
question_label: "Exercise 10"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 617 / book p. 596)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many nonzero entries does the matrix representing the relation $R$ on $A = \{1, 2, 3, \ldots, 1000\}$ consisting of the first 1000 positive integers have if $R$ is

a) $\{(a, b) \mid a \le b\}$?

b) $\{(a, b) \mid a = b \pm 1\}$?

c) $\{(a, b) \mid a + b = 1000\}$?

d) $\{(a, b) \mid a + b \le 1001\}$?

e) $\{(a, b) \mid a = 0\}$?

## Hint

Count the ordered pairs $(a, b)$ of positive integers not exceeding 1000 that satisfy each condition.

## Solution

a) For $a \le b$, each $b$ admits $b$ choices of $a$, so the count is $1 + 2 + \cdots + 1000 = \frac{1000 \cdot 1001}{2} = 500500$.

b) $a = b \pm 1$ means $|a - b| = 1$. The 999 pairs of neighbors $\{b, b + 1\}$ each occur in two orders, so the count is $2 \cdot 999 = 1998$.

c) $a + b = 1000$ with $a, b \ge 1$ gives $a = 1, \ldots, 999$ and $b = 1000 - a$, so the count is $999$.

d) For a fixed sum $s = a + b$, the number of pairs is $s - 1$, and $s$ ranges over $2, \ldots, 1001$. The count is $1 + 2 + \cdots + 1000 = 500500$.

e) $a = 0$ is impossible because every element of $A$ is positive, so the count is $0$.
