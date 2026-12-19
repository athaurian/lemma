---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q46"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 46
question_label: "Exercise 46"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 604 / book p. 583)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $S$ be a set with $n$ elements and let $a$ and $b$ be distinct elements of $S$. How many relations $R$ are there on $S$ such that

a) $(a, b) \in R$?
b) no ordered pair in $R$ has $a$ as its first element?
c) at least one ordered pair in $R$ has $a$ as its first element?
d) no ordered pair in $R$ has $a$ as its first element or $b$ as its second element?
e) at least one ordered pair in $R$ either has $a$ as its first element or has $b$ as its second element?
f) at least one ordered pair in $R$ either has $a$ as its first element or has $b$ as its second element?

## Hint

Count the ordered pairs that are forbidden, and use the complement principle for "at least one". In part d), the pair $(a,b)$ is counted twice if you simply subtract.

## Solution

$S \times S$ has $n^2$ pairs.

a) $(a,b)$ fixed present: $2^{n^2 - 1}$.

b) Forbid the $n$ pairs with first entry $a$: $2^{n^2 - n}$.

c) Complement of b): $2^{n^2} - 2^{n^2 - n}$.

d) Forbid the $n$ pairs with first entry $a$ and the $n$ pairs with second entry $b$. The pair $(a,b)$ lies in both groups, so $2n - 1$ pairs are forbidden and $n^2 - 2n + 1$ remain free: $2^{n^2 - 2n + 1}$.

e) and f) ask the same thing, the complement of d): $2^{n^2} - 2^{n^2 - 2n + 1}$.