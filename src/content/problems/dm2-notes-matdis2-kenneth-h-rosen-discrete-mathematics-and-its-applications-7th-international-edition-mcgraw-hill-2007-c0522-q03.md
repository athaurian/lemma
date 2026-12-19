---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 3
question_label: "Exercise 3"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q03.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 531)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A vending machine dispensing books of stamps accepts only one-dollar coins, $1 bills, and $5 bills.

a) Find a recurrence relation for the number of ways to deposit $n$ dollars in the vending machine, where the order in which the coins and bills are deposited matters.

b) What are the initial conditions?

c) How many ways are there to deposit \$10 for a book of stamps?

## Hint

Look at the last item deposited: a one-dollar coin, a $1 bill, or a $5 bill.

## Solution

a) Let $a_n$ be the number of ordered deposits totalling $n$ dollars. A deposit of $n$ dollars ends with one of three items: a one-dollar coin, a $1 bill, or a $5 bill. The first two possibilities each leave an arbitrary deposit of $n - 1$ dollars, and the third leaves an arbitrary deposit of $n - 5$ dollars. Hence
$$a_n = 2a_{n-1} + a_{n-5} \quad \text{for } n \ge 5.$$

b) $a_0 = 1$ (the empty deposit) and $a_n = 0$ for $n < 0$. Equivalently, $a_1 = 2$, $a_2 = 4$, $a_3 = 8$, and $a_4 = 16$.

c) Using the recurrence: $a_5 = 33$, $a_6 = 68$, $a_7 = 140$, $a_8 = 288$, $a_9 = 592$, and $a_{10} = 1217$. So there are $1217$ ways.
