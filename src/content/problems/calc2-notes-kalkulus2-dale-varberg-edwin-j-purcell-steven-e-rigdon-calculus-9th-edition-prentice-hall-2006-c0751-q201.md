---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q201"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 7
question_label: "15.2 Exercise 7"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q201.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, use the method of undetermined coefficients to solve each differential equation.

$y'' + 4y' + 3y = e^{-3x}$

## Hint

$e^{-3x}$ solves the homogeneous equation, so multiply the trial by $x$.

## Solution

The homogeneous solution is $y_h = C_1e^{-x} + C_2e^{-3x}$. Because $e^{-3x}$ is homogeneous, try $y_p = Axe^{-3x}$. Then
$$y_p'' + 4y_p' + 3y_p = -2Ae^{-3x} = e^{-3x},$$
so $A = -\frac{1}{2}$ and
$$y = C_1e^{-x} + C_2e^{-3x} - \frac{xe^{-3x}}{2}.$$
