---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q210"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 16
question_label: "15.2 Exercise 16"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q210.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

$y'' - 4y = 4\sin x$; $y = 4$, $y' = 0$ when $x = 0$

## Hint

$y_p = -\frac{4}{5}\sin x$, then fit the constants.

## Solution

The homogeneous solution is $y_h = C_1e^{2x} + C_2e^{-2x}$, and $y_p = -\frac{4}{5}\sin x$ (since $(-1-4)A = 4$). So $y = C_1e^{2x} + C_2e^{-2x} - \frac{4}{5}\sin x$.

The conditions give $C_1 + C_2 = 4$ and $2C_1 - 2C_2 - \frac{4}{5} = 0$, so $C_1 = \frac{11}{5}$, $C_2 = \frac{9}{5}$ and
$$y = \frac{11}{5}e^{2x} + \frac{9}{5}e^{-2x} - \frac{4}{5}\sin x.$$
