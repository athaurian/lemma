---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q208
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 208
question_label: Exercise 46
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 638 / book p. 617)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q46
---
## Problem

Which of these are partitions of the set of real numbers?

a) the negative real numbers, $\{0\}$, the positive real numbers

b) the set of irrational numbers, the set of rational numbers

c) the set of intervals $[k, k + 1]$, $k = \ldots, -2, -1, 0, 1, 2, \ldots$

d) the set of intervals $(k, k + 1)$, $k = \ldots, -2, -1, 0, 1, 2, \ldots$

e) the set of intervals $(k, k + 1]$, $k = \ldots, -2, -1, 0, 1, 2, \ldots$

f) the sets $\{x + n \mid n \in \mathbb{Z}\}$ for all $x \in [0, 1)$

## Hint

For intervals, ask which real numbers lie in two of them or in none.

## Solution

a) Partition: every real number is negative, zero, or positive, and these cases are exclusive.

b) Partition: every real number is rational or irrational, never both.

c) Not a partition: the intervals overlap at their endpoints, for example $1 \in [0, 1]$ and $1 \in [1, 2]$.

d) Not a partition: the integers belong to no interval.

e) Partition: every real number $r$ lies in exactly one interval. If $r$ is an integer it lies in $(r - 1, r]$, and otherwise it lies in $(k, k + 1]$ with $k = \lfloor r \rfloor$.

f) Partition: every real number is $x + n$ for a unique fractional part $x \in [0, 1)$ and a unique $n \in \mathbb{Z}$, and the sets for distinct $x$ are disjoint because $x - x' \in \mathbb{Z}$ with $x, x' \in [0, 1)$ forces $x = x'$.
