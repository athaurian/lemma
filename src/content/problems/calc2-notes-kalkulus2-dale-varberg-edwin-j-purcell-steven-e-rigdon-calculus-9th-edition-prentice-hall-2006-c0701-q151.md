---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q151"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 47
question_label: "13.7 Exercise 47"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q151.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 722)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the marginal PDF for the random variable $X$ in Problem 43 and use it to calculate $E(X)$.

## Hint

In Problem 43, $f(x,y) = \frac{1}{288}y$ for $0 \le y \le x \le 12$. For fixed $x$, integrate $y$ from $0$ to $x$.

## Solution

From Problem 43, $f(x,y) = \frac{1}{288}y$ on $0 \le y \le x \le 12$. For a given $x \in [0,12]$, the smallest and largest values of $y$ are $0$ and $x$, so

$$f_X(x) = \int_0^x \frac{1}{288}y\,dy = \frac{x^2}{576}, \qquad 0 \le x \le 12.$$

Then

$$E(X) = \int_0^{12} x\cdot\frac{x^2}{576}\,dx = \frac{1}{576}\cdot\frac{12^4}{4} = 9,$$

which agrees with the value $E(X) = 9$ obtained directly from the joint density in Problem 43.
