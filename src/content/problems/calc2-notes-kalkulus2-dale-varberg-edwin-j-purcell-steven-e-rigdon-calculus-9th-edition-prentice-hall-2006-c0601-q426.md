---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q426"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps123"
question_number: 37
question_label: "12.3 Exercise 37"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q426.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 643 / book p. 634)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $f(x,y) = x^2y/(x^4+y^2)$.

(a) Show that $f(x,y)\to 0$ as $(x,y)\to(0,0)$ along any straight line $y = mx$.

(b) Show that $f(x,y)\to\frac{1}{2}$ as $(x,y)\to(0,0)$ along the parabola $y = x^2$.

(c) What conclusion do you draw?

## Hint

Substitute the path into the formula and simplify before taking the limit.

## Solution

(a) Along $y = mx$:

$$f(x,mx) = \frac{mx^3}{x^4+m^2x^2} = \frac{mx}{x^2+m^2} \to 0 \quad (x\to 0).$$

(Also on the $y$-axis $x=0$: $f = 0$.)

(b) Along $y = x^2$:

$$f(x,x^2) = \frac{x^4}{x^4+x^4} = \frac{1}{2}.$$

(c) The limit does not exist: every straight line gives $0$ but the parabola gives $1/2$. Checking only lines is not enough to prove a limit exists.
