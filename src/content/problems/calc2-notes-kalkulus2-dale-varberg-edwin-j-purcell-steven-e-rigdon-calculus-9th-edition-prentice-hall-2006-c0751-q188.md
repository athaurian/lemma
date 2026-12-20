---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q188"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps151"
question_number: 24
question_label: "15.1 Exercise 24"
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

Show that if $\alpha \pm \beta i$ are complex conjugate roots of the auxiliary equation, then $y = C_1e^{\alpha x}\cos\beta x + C_2e^{\alpha x}\sin\beta x$ is a solution of $y'' + a_1y' + a_2y = 0$.

## Hint

Use Euler's formula $e^{(\alpha \pm \beta i)x} = e^{\alpha x}(\cos\beta x \pm i\sin\beta x)$ and linearity.

## Solution

The complex exponentials $e^{(\alpha+\beta i)x}$ and $e^{(\alpha-\beta i)x}$ are solutions because $\alpha \pm \beta i$ satisfy the auxiliary equation. By Euler's formula,
$$e^{(\alpha \pm \beta i)x} = e^{\alpha x}(\cos\beta x \pm i\sin\beta x).$$
Taking the sum and difference of the two solutions, and using linearity,
$$e^{\alpha x}\cos\beta x = \frac{e^{(\alpha+\beta i)x} + e^{(\alpha-\beta i)x}}{2}, \qquad e^{\alpha x}\sin\beta x = \frac{e^{(\alpha+\beta i)x} - e^{(\alpha-\beta i)x}}{2i}$$
are also solutions, and so is any linear combination $C_1e^{\alpha x}\cos\beta x + C_2e^{\alpha x}\sin\beta x$.
