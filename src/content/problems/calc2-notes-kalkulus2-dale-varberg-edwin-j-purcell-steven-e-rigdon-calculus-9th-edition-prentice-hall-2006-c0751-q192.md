---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q192"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps151"
question_number: 28
question_label: "15.1 Exercise 28"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q192.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 788)"
rubric_files: []
has_diagram: false
---

## Problem

[CAS] Use a CAS to solve each of the following equations:
$y'' + 5y' + 6.25y = 0$; $y(0) = 2$, $y'(0) = -1.5$

## Hint

$r^2 + 5r + 6.25 = (r + 2.5)^2$.

## Solution

The auxiliary equation is $(r + 2.5)^2 = 0$, so
$$y = (C_1 + C_2x)e^{-2.5x}.$$
$y(0) = C_1 = 2$, and $y'(0) = C_2 - 2.5C_1 = -1.5$ gives $C_2 = 3.5$. Hence
$$y = \left(2 + \frac{7x}{2}\right)e^{-5x/2}.$$
