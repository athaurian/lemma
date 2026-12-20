---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q253"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch15-review-sample-test"
question_number: 7
question_label: "Sample Test Problem 7"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q253.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 796)"
rubric_files: []
has_diagram: false
---

## Problem

$y'' + 4y' + 4y = e^{-2x}$

## Hint

Resonance: try $y_p = Ax^2e^{-2x}$.

## Solution

The homogeneous solution is $(C_1 + C_2x)e^{-2x}$. Because $e^{-2x}$ is homogeneous, try $y_p = Ax^2e^{-2x}$. Then $y_p'' + 4y_p' + 4y_p = 2Ae^{-2x}$, so $A = 1/2$ and
$$y = (C_1 + C_2x)e^{-2x} + \frac{x^2e^{-2x}}{2}.$$
