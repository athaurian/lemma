---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q009"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 1
question_label: "8.4 Concepts Review 1"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

The integral $\int_0^1 (1/\sqrt{x})\,dx$ does not exist in the proper sense because the function $f(x) = 1/\sqrt{x}$ is ____ on the interval $(0,1]$.

## Hint

Ask whether the integrand stays bounded on the whole interval of integration.

## Solution

As $x \to 0^+$, the value $1/\sqrt{x} \to \infty$, so $f$ has no upper bound on $(0,1]$: for every $M > 0$ there is an $x$ with $f(x) > M$. The function is therefore not bounded, so the ordinary (proper) Riemann integral does not exist. The missing word is **unbounded**.