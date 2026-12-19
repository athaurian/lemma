---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q100"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 100
question_label: "Exercise 9"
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

How many nonzero entries does the matrix representing the relation $R$ on $A = \{1, 2, 3, \ldots, 100\}$ consisting of the first 100 positive integers have if $R$ is

a) $\{(a, b) \mid a > b\}$? b) $\{(a, b) \mid a = b\}$?

c) $\{(a, b) \mid a = b + 1\}$? d) $\{(a, b) \mid a = 1\}$?

e) $\{(a, b) \mid ab = 1\}$?

## Hint

Each nonzero entry of the $100 \times 100$ matrix corresponds to exactly one ordered pair $(a, b)$ in $R$, so count the pairs satisfying each condition.

## Solution

The matrix has a row and a column for each element of $A$, and a nonzero entry for each pair in $R$.

a) For $a > b$, the element $a$ admits $a - 1$ choices of $b$, so the count is $99 + 98 + \cdots + 1 = \frac{99 \cdot 100}{2} = 4950$.

b) $a = b$ is satisfied by the 100 pairs $(1, 1), (2, 2), \ldots, (100, 100)$, so the count is $100$.

c) $a = b + 1$ requires $b \in \{1, \ldots, 99\}$ and $a = b + 1$, giving $99$ pairs.

d) $a = 1$ allows any $b \in A$, giving $100$ pairs $(1, b)$.

e) $ab = 1$ with positive integers forces $a = b = 1$, so the count is $1$.
