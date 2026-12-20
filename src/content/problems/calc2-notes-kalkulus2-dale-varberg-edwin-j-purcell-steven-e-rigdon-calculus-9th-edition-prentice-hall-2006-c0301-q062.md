---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q062"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q062.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 310)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a CAS (computer algebra system) badge next to the number."
---

## Problem

Using the same axes, draw the graphs of $y = x^n$ on $[0,1]$ for $n = 1, 2, 4, 10$, and $100$. Find the length of each of these curves. Guess at the length when $n = 10{,}000$.

## Hint

For each $n$ the length is $L(n) = \int_0^1\sqrt{1 + n^2x^{2n-2}}\,dx$. Evaluate numerically and think about what the graphs do as $n$ grows.

## Solution

All the graphs pass through $(0,0)$ and $(1,1)$. For small $n$ they are gentle arcs, and as $n$ grows they stay close to the $x$-axis until $x$ nears 1, where they rise steeply to the corner $(1,1)$.

The length is

$$L(n) = \int_0^1\sqrt{1 + n^2x^{2n-2}}\,dx.$$

For $n = 1$ this gives $L(1) = \int_0^1\sqrt{2}\,dx = \sqrt{2} \approx 1.41421$. Evaluating the others numerically:

$$L(2) = \frac{\sqrt{5}}{2} + \frac{\operatorname{arcsinh} 2}{4} \approx 1.47894, \quad L(4) \approx 1.60023, \quad L(10) \approx 1.75441, \quad L(100) \approx 1.95167.$$

As $n$ increases the graph approaches the $x$-axis on $[0,1)$ plus the vertical segment at $x = 1$, so the length tends to $1 + 1 = 2$. For $n = 10{,}000$ the numeric value is about $1.99905$, so the guess is

\boxed{2}
