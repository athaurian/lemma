---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q264"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 38
question_label: "9.2 Exercise 38"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q264.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 471)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

38. Repeat Problem 37 for the case where the probability of a head is $p$ and the probability of a tail is $1 - p$.

## Hint

Same geometric series, now with ratio $(1-p)^2$.

## Solution

Peter wins if the first head comes on an odd toss:

$$P(\text{Peter wins}) = p + (1-p)^{2}p + (1-p)^{4}p + \cdots = \frac{p}{1-(1-p)^{2}}.$$

Since $1-(1-p)^2 = 2p - p^2 = p(2-p)$,

$$P(\text{Peter wins}) = \frac{p}{p(2-p)} = \frac{1}{2-p}.$$

(For $p = \frac{1}{3}$ this gives $\frac{3}{5}$, agreeing with Problem 37.)
