---
id: dm1-notes-rosen-discrete-math-8e-c0661-q46
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 46
question_label: Exercise 46
points: null
language: en
topics:
- sets
- functions-and-sequences
proposed_topics:
- partitions
difficulty: 2
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 671 / book p. 648)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q208
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q208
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

For interval families, test an endpoint and an integer. Closed intervals overlap at endpoints, open intervals omit them, and half-open intervals can split the real line exactly. For f), write each real number as a fractional part plus an integer.

## Solution

a) Yes. By trichotomy of the order on $\mathbb{R}$, every real number falls into exactly one of these sets.

b) Yes. Every real number is rational or irrational, never both.

c) No. The integer $k + 1$ lies in both $[k, k + 1]$ and $[k + 1, k + 2]$, so the sets overlap.

d) No. No interval $(k, k + 1)$ contains the integer $k$, so the integers lie in none of the sets.

e) Yes. For a real number $r$, the interval is $(k, k + 1]$ with $k = \lceil r \rceil - 1$, and this $k$ is unique.

f) Yes. Every real number $r$ has a unique representation $r = x + n$ with $x \in [0, 1)$ being the fractional part and $n = \lfloor r \rfloor$.
