---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q008"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 8
question_label: "9.8 Exercise 8"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q008.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 504)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-18, find the terms through $x^5$ in the Maclaurin series for $f(x)$. Hint: It may be easiest to use known Maclaurin series and then perform multiplications, divisions, and so on. For example, $\tan x = (\sin x)/(\cos x)$.

8. $f(x) = \dfrac{\cos x - 1 + x^2/2}{x^4}$

## Hint

Expand $\cos x$ far enough that the constant, $x^2$, and $x^4$ terms survive, then divide by $x^4$.

## Solution

Use

$$\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \frac{x^6}{720} + \frac{x^8}{40320} - \cdots.$$

Then

$$\cos x - 1 + \frac{x^2}{2} = \frac{x^4}{24} - \frac{x^6}{720} + \frac{x^8}{40320} - \cdots,$$

and dividing by $x^4$,

$$f(x) = \frac{1}{24} - \frac{x^2}{720} + \frac{x^4}{40320} - \cdots.$$

The function is not defined at $x = 0$, but the series shows that it has a removable singularity there, with limiting value $\frac{1}{24}$.
