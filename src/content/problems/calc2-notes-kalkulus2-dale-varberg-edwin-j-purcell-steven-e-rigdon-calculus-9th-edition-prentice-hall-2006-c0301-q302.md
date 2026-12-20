---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q302"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 56
question_label: "56"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

Prove Napier's Inequality, which says that, for $0 < x < y$,
$$\frac{1}{y} < \frac{\ln y - \ln x}{y - x} < \frac{1}{x}.$$

## Hint

Write the difference quotient as an average value: $\frac{1}{y - x}\int_x^y \frac{dt}{t}$.

## Solution

Since $\ln y - \ln x = \int_x^y \frac{dt}{t}$,
$$\frac{\ln y - \ln x}{y - x} = \frac{1}{y - x}\int_x^y \frac{dt}{t}.$$

For $x < t < y$ we have $\frac{1}{y} < \frac{1}{t} < \frac{1}{x}$. Integrating these inequalities over $[x, y]$ and dividing by the positive length $y - x$:
$$\frac{1}{y} = \frac{1}{y - x}\int_x^y \frac{1}{y}\,dt < \frac{1}{y - x}\int_x^y \frac{dt}{t} < \frac{1}{y - x}\int_x^y \frac{1}{x}\,dt = \frac{1}{x}.$$

Therefore
$$\frac{1}{y} < \frac{\ln y - \ln x}{y - x} < \frac{1}{x}.$$
