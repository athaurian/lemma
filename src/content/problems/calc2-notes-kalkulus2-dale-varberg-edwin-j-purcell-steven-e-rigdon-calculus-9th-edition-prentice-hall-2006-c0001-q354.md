---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q354"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

Is every polynomial of even degree an even function? Is every polynomial of odd degree an odd function? Explain.

## Hint

Compare $p(-x)$ with $p(x)$ for a polynomial written as $p(x) = a_n x^n + \cdots + a_1 x + a_0$, and look for a counterexample.

## Solution

No to both questions.

A polynomial $p(x) = a_n x^n + \cdots + a_1 x + a_0$ is even exactly when every odd-power coefficient vanishes, and odd exactly when every even-power coefficient vanishes (including $a_0 = 0$). The parity of the degree does not force either condition.

Even degree, not even: $p(x) = x^2 + x$ has degree $2$, yet $p(-x) = x^2 - x \ne p(x)$.

Odd degree, not odd: $q(x) = x^3 + x^2$ has degree $3$, yet $q(-x) = -x^3 + x^2 \ne -q(x)$.

Conversely, a polynomial with only even powers is even (like $x^4 + 1$) and one with only odd powers is odd (like $x^3 + x$), but these are special cases, not consequences of the degree alone.
