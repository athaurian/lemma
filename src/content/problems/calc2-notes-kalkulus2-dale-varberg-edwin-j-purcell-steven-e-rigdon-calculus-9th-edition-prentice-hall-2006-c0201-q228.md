---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q228"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 51
question_label: "Sample Test 51"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q228.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 221)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Fixed-Point Algorithm to solve $3x - \cos 2x = 0$, starting with $x_1 = 0.5$.

## Hint

Rewrite as $x = \frac{\cos 2x}{3}$ and iterate.

## Solution

Rewrite $3x - \cos 2x = 0$ as $x = g(x)$ with $g(x) = \frac{\cos 2x}{3}$. Since $|g'(x)| = \left|\frac{2\sin 2x}{3}\right| < 1$ near the root, the iteration converges. Starting with $x_1 = 0.5$:
$$x_2 = 0.18010,\quad x_3 = 0.31194,\quad x_4 = 0.27054,\quad x_5 = 0.28572,\quad x_6 = 0.28038.$$
Continuing,
$$\boxed{x \approx 0.281785}.$$
