---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q291"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 45
question_label: "45"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q291.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

Solve for $x$: $\displaystyle\int_{1/3}^{x} \frac{1}{t}\,dt = 2\int_{1}^{x} \frac{1}{t}\,dt$.

## Hint

Both sides are logarithms, and the equation makes sense only for $x > 0$.

## Solution

For $x > 0$,
$$\int_{1/3}^{x} \frac{dt}{t} = \ln x - \ln\frac{1}{3} = \ln x + \ln 3,$$
$$2\int_{1}^{x} \frac{dt}{t} = 2(\ln x - \ln 1) = 2\ln x.$$

Setting the two expressions equal:
$$\ln x + \ln 3 = 2\ln x \implies \ln 3 = \ln x \implies x = 3.$$

$$\boxed{x = 3}$$
