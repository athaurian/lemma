---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q247"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.5, Problem Set 1.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps15"
question_number: 49
question_label: "49"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q247.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 91 / book p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

The line $y = ax + b$ is called an oblique asymptote to the graph of $y = f(x)$ if either $\lim_{x\to\infty}[f(x) - (ax + b)] = 0$ or $\lim_{x\to-\infty}[f(x) - (ax + b)] = 0$. Find the oblique asymptote for
$$f(x) = \frac{2x^4 + 3x^3 - 2x - 4}{x^3 - 1}.$$
Hint: Begin by dividing the denominator into the numerator.

## Hint

Perform polynomial division: $2x^4 + 3x^3 - 2x - 4 = (x^3 - 1)(2x + 3) - 1$.

## Solution

Dividing, $f(x) = 2x + 3 - \dfrac{1}{x^3 - 1}$. Since $\dfrac{1}{x^3 - 1} \to 0$ as $x\to\pm\infty$, the oblique asymptote is $y = 2x + 3$.
