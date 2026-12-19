---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q06"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 6
question_label: "Exercise 6"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q06.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 531)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a recurrence relation for the number of strictly increasing sequences of positive integers that have 1 as their first term and $n$ as their last term, where $n$ is a positive integer. That is, sequences $a_1, a_2, \ldots, a_k$, where $a_1 = 1$, $a_k = n$, and $a_j < a_{j+1}$ for $j = 1, 2, \ldots, k-1$.

b) What are the initial conditions?

c) How many sequences of the type described in (a) are there when $n$ is an integer with $n \ge 2$?

## Hint

Such a sequence is determined by which of the integers $2, 3, \ldots, n-1$ it contains.

## Solution

a) A strictly increasing sequence starting at 1 and ending at $n$ is exactly the choice of a subset of $\{2, 3, \ldots, n-1\}$ (the chosen elements are listed in increasing order between 1 and $n$). Split on whether $n - 1$ is chosen: the sequences that omit $n - 1$ are the sequences ending at $n - 1$, and the sequences that contain $n - 1$ become sequences ending at $n - 1$ after deleting the final term $n$. Hence
$$a_n = 2a_{n-1} \quad \text{for } n \ge 3.$$

b) $a_1 = 1$ (the sequence consisting of 1 alone) and $a_2 = 1$ (the sequence $1, 2$).

c) Iterating, $a_n = 2^{n-2}$ for $n \ge 2$.
