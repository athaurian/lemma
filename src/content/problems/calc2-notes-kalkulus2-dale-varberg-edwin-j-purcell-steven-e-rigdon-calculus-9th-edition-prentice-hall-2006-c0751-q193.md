---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q193"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps151"
question_number: 29
question_label: "15.1 Exercise 29"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q193.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 788)"
rubric_files: []
has_diagram: false
---

## Problem

[CAS] Use a CAS to solve each of the following equations:
$2y'' + y' + 2y = 0$; $y(0) = 0$, $y'(0) = 1.25$

## Hint

The roots are $\frac{-1 \pm i\sqrt{15}}{4}$.

## Solution

The roots of $2r^2 + r + 2 = 0$ are $\frac{-1 \pm i\sqrt{15}}{4}$, so
$$y = e^{-x/4}\left(C_1\cos\frac{\sqrt{15}x}{4} + C_2\sin\frac{\sqrt{15}x}{4}\right).$$
$y(0) = C_1 = 0$, and $y'(0) = \frac{\sqrt{15}}{4}C_2 = \frac{5}{4}$ gives $C_2 = \frac{5}{\sqrt{15}} = \frac{\sqrt{15}}{3}$. Hence
$$y = \frac{\sqrt{15}}{3}e^{-x/4}\sin\frac{\sqrt{15}x}{4}.$$
