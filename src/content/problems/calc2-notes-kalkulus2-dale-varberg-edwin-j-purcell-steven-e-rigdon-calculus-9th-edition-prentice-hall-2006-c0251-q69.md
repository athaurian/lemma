---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q69"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 41
question_label: "4.4 Exercise 41"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q69.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-58, use the Substitution Rule for Definite Integrals to evaluate each definite integral.

$$\int_{-3}^3 \sqrt{7 + 2t^2}(8t)\,dt$$

## Hint

The integrand is odd: $\sqrt{7+2t^2}$ is even and $8t$ is odd, and the interval is symmetric about $0$.

## Solution

The integrand $g(t) = 8t\sqrt{7+2t^2}$ is odd, since $g(-t) = -g(t)$, and the interval $[-3,3]$ is symmetric about the origin. Therefore
$$\int_{-3}^3 \sqrt{7+2t^2}(8t)\,dt = \boxed{0}.$$
(Equivalently, with $u = 7+2t^2$, $du = 4t\,dt$, the limits are both $25$, so the integral vanishes.)
