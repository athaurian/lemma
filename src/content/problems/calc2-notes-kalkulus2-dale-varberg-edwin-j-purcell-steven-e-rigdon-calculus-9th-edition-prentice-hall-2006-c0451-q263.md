---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q263"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 37
question_label: "9.2 Exercise 37"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q263.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 471)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

37. Suppose that Peter and Paul alternate tossing a coin for which the probability of a head is $\frac{1}{3}$ and the probability of a tail is $\frac{2}{3}$. If they toss until someone gets a head, and Peter goes first, what is the probability that Peter wins?

## Hint

Peter wins on toss $1$, $3$, $5$, ... Sum the probabilities of these disjoint cases.

## Solution

Peter wins if the first head occurs on an odd-numbered toss. The probability of a head is $\frac{1}{3}$ and of a tail $\frac{2}{3}$, so

$$P(\text{Peter wins}) = \frac{1}{3} + \left(\frac{2}{3}\right)^{2}\frac{1}{3} + \left(\frac{2}{3}\right)^{4}\frac{1}{3} + \cdots = \frac{1}{3}\sum_{k=0}^{\infty}\left(\frac{4}{9}\right)^{k} = \frac{1/3}{1-4/9} = \frac{1/3}{5/9} = \frac{3}{5}.$$

Peter wins with probability $\frac{3}{5}$.
