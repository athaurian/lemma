---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q382"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 25
question_label: "4.3 Exercise 25"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q382.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-26, find $G'(x)$.

$$G(x) = \int_{-x^2}^{x} \frac{t^2}{1 + t^2}\,dt$$

Hint: $\int_{-x^2}^{x} = \int_{-x^2}^{0} + \int_0^{x}$

## Hint

By the Fundamental Theorem of Calculus $\frac{d}{dx}\int_a^x f(t)\,dt = f(x)$, with the chain rule when a limit depends on $x$ (and a minus sign for a lower limit).

## Solution

By the Fundamental Theorem of Calculus (with the chain rule where a limit depends on $x$),
$$\boxed{G'(x) = \frac{x^2}{1+x^2} + \frac{2x^5}{1+x^4}}.$$
