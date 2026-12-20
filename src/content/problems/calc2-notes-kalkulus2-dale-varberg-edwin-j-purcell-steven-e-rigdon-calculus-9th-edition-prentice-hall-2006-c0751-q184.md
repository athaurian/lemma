---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q184"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps151"
question_number: 20
question_label: "15.1 Exercise 20"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q184.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 787)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, solve each differential equation.

Solve $y'' - 2y' + 2y = 0$ and express your answer in the form $ce^{\alpha x}\sin(\beta x + \gamma)$. Hint: Let $\sin\gamma = C_1/c$ and $\cos\gamma = C_2/c$, where $c = \sqrt{C_1^2 + C_2^2}$.

## Hint

The roots are $1 \pm i$, so $y = e^x(C_1\cos x + C_2\sin x)$.

## Solution

The auxiliary equation $r^2 - 2r + 2 = 0$ has roots $1 \pm i$, so
$$y = e^{x}(C_1\cos x + C_2\sin x).$$
With $c = \sqrt{C_1^2 + C_2^2}$, $\sin\gamma = C_1/c$, $\cos\gamma = C_2/c$, the sum is
$$y = ce^{x}\sin(x + \gamma),$$
because $c\sin(x + \gamma) = c(\sin x\cos\gamma + \cos x\sin\gamma) = C_2\sin x + C_1\cos x$.
