---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q190"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps151"
question_number: 26
question_label: "15.1 Exercise 26"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 788)"
rubric_files: []
has_diagram: false
---

## Problem

Let the roots of the auxiliary equation $r^2 + a_1r + a_2 = 0$ be $\alpha \pm \beta i$. From Problem 25c, it follows, just as in the real case, that $y = c_1e^{(\alpha+\beta i)x} + c_2e^{(\alpha-\beta i)x}$ satisfies $(D^2 + a_1D + a_2)y = 0$. Show that this solution can be rewritten in the form
$$y = C_1e^{\alpha x}\cos\beta x + C_2e^{\alpha x}\sin\beta x$$
giving another approach to Theorem C.

## Hint

Apply Euler's formula and collect the cosine and sine terms.

## Solution

By Euler's formula,
$$y = e^{\alpha x}\left(c_1e^{i\beta x} + c_2e^{-i\beta x}\right) = e^{\alpha x}\left[(c_1 + c_2)\cos\beta x + i(c_1 - c_2)\sin\beta x\right].$$
Setting $C_1 = c_1 + c_2$ and $C_2 = i(c_1 - c_2)$,
$$y = C_1e^{\alpha x}\cos\beta x + C_2e^{\alpha x}\sin\beta x,$$
which is the form in Theorem C.
