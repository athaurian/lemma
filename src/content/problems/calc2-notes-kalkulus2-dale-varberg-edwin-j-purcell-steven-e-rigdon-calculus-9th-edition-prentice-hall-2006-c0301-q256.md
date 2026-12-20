---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q256"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q256.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 339)"
rubric_files: []
has_diagram: false
---
## Problem

In Problems 3–14, find the indicated derivative (see Examples 1 and 2). Assume in each case that $x$ is restricted so that $\ln$ is defined.

$\frac{dr}{dx}$ if $r = \frac{\ln x}{x^2 \ln x^2} + \left(\ln\frac{1}{x}\right)^3$

## Hint

Simplify first: $x^2\ln x^2 = 2x^2\ln x$ and $\ln\frac{1}{x} = -\ln x$.

## Solution

For $x > 0$, $x \ne 1$,
$$\frac{\ln x}{x^2\ln x^2} = \frac{\ln x}{2x^2\ln x} = \frac{1}{2x^2}, \qquad \left(\ln\frac{1}{x}\right)^3 = (-\ln x)^3 = -(\ln x)^3.$$

Thus $r = \frac{1}{2}x^{-2} - (\ln x)^3$ and
$$\frac{dr}{dx} = -x^{-3} - 3(\ln x)^2 \cdot \frac{1}{x} = -\frac{1}{x^3} - \frac{3(\ln x)^2}{x}.$$

$$\boxed{\frac{dr}{dx} = -\frac{1}{x^3} - \frac{3(\ln x)^2}{x}}$$
