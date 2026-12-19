---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q19"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 19
question_label: "Exercise 19"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q19.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 532)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Messages are transmitted over a communications channel using two signals. The transmittal of one signal requires 1 microsecond, and the transmittal of the other signal requires 2 microseconds.

a) Find a recurrence relation for the number of different messages consisting of sequences of these two signals, where each signal in the message is immediately followed by the next signal, that can be sent in $n$ microseconds.

b) What are the initial conditions?

c) How many different messages can be sent in 10 microseconds using these two signals?

## Hint

The last signal in a message takes either 1 or 2 microseconds.

## Solution

a) Let $a_n$ be the number of messages lasting $n$ microseconds. A message ends with the 1-microsecond signal (leaving a message of length $n - 1$) or with the 2-microsecond signal (leaving a message of length $n - 2$), so
$$a_n = a_{n-1} + a_{n-2} \quad \text{for } n \ge 2.$$

b) $a_0 = 1$ (the empty message) and $a_1 = 1$.

c) The sequence is 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, so $a_{10} = 89$.
