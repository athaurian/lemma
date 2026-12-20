---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q228"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps153"
question_number: 10
question_label: "15.3 Exercise 10"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q228.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 795)"
rubric_files: []
has_diagram: false
---

## Problem

Find the current $I$ as a function of time in Problem 9 if the capacitor has an initial charge of $4$ coulombs.

## Hint

Use $Q(0) = 4$ in $Q' + Q = 10^{-6}$ and then $I = Q'$.

## Solution

With $Q(0) = 4$ and the same equation $Q' + Q = 10^{-6}$,
$$Q = 10^{-6} + \left(4 - 10^{-6}\right)e^{-t}.$$
Differentiating,
$$I = \left(10^{-6} - 4\right)e^{-t}\text{ A}.$$
