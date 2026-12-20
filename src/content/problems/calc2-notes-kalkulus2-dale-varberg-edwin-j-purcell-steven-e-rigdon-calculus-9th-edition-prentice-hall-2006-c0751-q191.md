---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q191"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps151"
question_number: 27
question_label: "15.1 Exercise 27"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q191.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 788)"
rubric_files: []
has_diagram: false
---

## Problem

[CAS] Use a CAS to solve each of the following equations:
$y'' - 4y' - 6y = 0$; $y(0) = 1$, $y'(0) = 2$

## Hint

The roots of $r^2 - 4r - 6 = 0$ are $2 \pm \sqrt{10}$. The initial conditions simplify nicely.

## Solution

The roots are $r = 2 \pm \sqrt{10}$, so
$$y = e^{2x}\left(C_1\cosh\sqrt{10}x + C_2\sinh\sqrt{10}x\right).$$
$y(0) = C_1 = 1$, and $y'(0) = 2C_1 + \sqrt{10}\,C_2 = 2$ gives $C_2 = 0$. Hence
$$y = e^{2x}\cosh\left(\sqrt{10}x\right).$$
