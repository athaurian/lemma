---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q207"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 13
question_label: "15.2 Exercise 13"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q207.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

$y'' + 9y = \sin x + e^{2x}$

## Hint

Use superposition: solve separately for $\sin x$ and $e^{2x}$.

## Solution

The homogeneous solution is $y_h = C_1\cos 3x + C_2\sin 3x$.

For $\sin x$, try $A\sin x$: $(-1 + 9)A = 1$, so $A = \frac{1}{8}$. For $e^{2x}$, try $Be^{2x}$: $(4 + 9)B = 1$, so $B = \frac{1}{13}$. Hence
$$y = C_1\cos 3x + C_2\sin 3x + \frac{\sin x}{8} + \frac{e^{2x}}{13}.$$
