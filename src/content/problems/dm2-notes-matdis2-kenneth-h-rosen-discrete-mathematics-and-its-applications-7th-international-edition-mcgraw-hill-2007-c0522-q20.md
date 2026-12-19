---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q20"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 20
question_label: "Exercise 20"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q20.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 532)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A bus driver pays all tolls, using only nickels and dimes, by throwing one coin at a time into the mechanical toll collector.

a) Find a recurrence relation for the number of different ways the bus driver can pay a toll of $n$ cents (where the order in which the coins are used matters).

b) In how many different ways can the driver pay a toll of 45 cents?

## Hint

The last coin thrown is a nickel or a dime.

## Solution

a) Let $a_n$ be the number of ordered sequences of nickels (5 cents) and dimes (10 cents) totalling $n$ cents. The last coin is a nickel or a dime, so
$$a_n = a_{n-5} + a_{n-10},$$
with $a_0 = 1$ and $a_n = 0$ for $n < 0$.

b) Iterating the recurrence up to $n = 45$ gives $a_{45} = 55$. Equivalently, a payment with $j$ dimes uses $9 - 2j$ nickels and has $\binom{9-j}{j}$ orderings, so the total is $\binom{9}{0} + \binom{8}{1} + \binom{7}{2} + \binom{6}{3} + \binom{5}{4} = 1 + 8 + 21 + 20 + 5 = 55$.
