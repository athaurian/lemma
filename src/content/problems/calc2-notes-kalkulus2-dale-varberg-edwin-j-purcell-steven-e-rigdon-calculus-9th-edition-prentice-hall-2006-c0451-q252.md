---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q252"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 26
question_label: "9.2 Exercise 26"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

26. Three people, A, B, and C, divide an apple as follows. First they divide it into fourths, each taking a quarter. Then they divide the leftover quarter into fourths, each taking a quarter, and so on. Show that each gets a third of the apple.

## Hint

At each round a quarter of the remaining quarter is taken by each person. Write each person's share as a geometric series.

## Solution

At the first round each person takes $\frac{1}{4}$ of the apple, leaving $\frac{1}{4}$. At the second round each takes $\frac{1}{4}$ of that leftover, which is $\frac{1}{4} \cdot \frac{1}{4} = \frac{1}{16}$, leaving $\frac{1}{4} \cdot \frac{1}{4}$. At the third round each takes $\frac{1}{4}$ of that, namely $\frac{1}{64}$, and so on.

Each person's total share is the geometric series

$$\frac{1}{4} + \frac{1}{16} + \frac{1}{64} + \cdots = \sum_{k=0}^{\infty} \frac{1}{4}\left(\frac{1}{4}\right)^{k} = \frac{1/4}{1-1/4} = \frac{1}{3}.$$

So each gets exactly a third of the apple, and the three shares add up to the whole apple.
