---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q18"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 54
question_label: "4.3 Exercise 54"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Does there exist a function $f$ such that $\int_0^x f(t)\,dt = x + 1$? Explain.

## Hint

Test the equation at $x = 0$, where the integral is zero regardless of $f$.

## Solution

No. At $x = 0$ the left side is $\int_0^0 f(t)\,dt = 0$, while the right side is $0 + 1 = 1$, which is impossible.

Equivalently, differentiating both sides would give $f(x) = 1$, but then $\int_0^x 1\,dt = x \neq x + 1$. An accumulation function $\int_0^x f(t)\,dt$ always vanishes at $x = 0$, so it cannot equal $x + 1$.
