---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q218"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 24
question_label: "15.2 Exercise 24"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q218.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

Solve $y'' + 4y = \sin^3 x$

## Hint

Write $\sin^3 x = \frac{3\sin x - \sin 3x}{4}$ and use undetermined coefficients.

## Solution

The homogeneous solution is $y_h = C_1\cos 2x + C_2\sin 2x$, and
$$\sin^3 x = \frac{3\sin x - \sin 3x}{4}.$$
For $\frac{3}{4}\sin x$, try $A\sin x$: $3A = \frac{3}{4}$, so $A = \frac{1}{4}$. For $-\frac{1}{4}\sin 3x$, try $B\sin 3x$: $-5B = -\frac{1}{4}$, so $B = \frac{1}{20}$. Hence
$$y = C_1\cos 2x + C_2\sin 2x + \frac{\sin x}{4} + \frac{\sin 3x}{20}.$$
