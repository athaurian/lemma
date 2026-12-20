---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q194"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps151"
question_number: 30
question_label: "15.1 Exercise 30"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q194.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 788)"
rubric_files: []
has_diagram: false
---

## Problem

[CAS] Use a CAS to solve each of the following equations:
$3y'' - 2y' + y = 0$; $y(0) = 2.5$, $y'(0) = -1.5$

## Hint

The roots are $\frac{1 \pm i\sqrt{2}}{3}$.

## Solution

The roots of $3r^2 - 2r + 1 = 0$ are $\frac{1 \pm i\sqrt{2}}{3}$, so
$$y = e^{x/3}\left(C_1\cos\frac{\sqrt{2}x}{3} + C_2\sin\frac{\sqrt{2}x}{3}\right).$$
$y(0) = C_1 = \frac{5}{2}$, and $y'(0) = \frac{1}{3}\cdot\frac{5}{2} + \frac{\sqrt{2}}{3}C_2 = -\frac{3}{2}$ gives $C_2 = -\frac{7\sqrt{2}}{2}$. Hence
$$y = e^{x/3}\left(\frac{5}{2}\cos\frac{\sqrt{2}x}{3} - \frac{7\sqrt{2}}{2}\sin\frac{\sqrt{2}x}{3}\right).$$
