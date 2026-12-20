---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q286"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

Explain why $\lim\limits_{x \to 0} \ln\frac{\sin x}{x} = 0$.

## Hint

Use the standard limit $\frac{\sin x}{x} \to 1$ and the continuity of the logarithm at $1$.

## Solution

For small $x \ne 0$, $\frac{\sin x}{x} > 0$, so $\ln\frac{\sin x}{x}$ is defined. Since
$$\lim_{x \to 0} \frac{\sin x}{x} = 1$$
and $\ln$ is continuous at $1$, we may pass the limit inside:
$$\lim_{x \to 0} \ln\frac{\sin x}{x} = \ln\left(\lim_{x \to 0}\frac{\sin x}{x}\right) = \ln 1 = 0.$$

Equivalently, $\ln\frac{\sin x}{x} \approx \ln 1 = 0$ for small $x$, since $\ln u \approx u - 1$ near $u = 1$ and $\frac{\sin x}{x} - 1 \approx -\frac{x^2}{6} \to 0$.
