---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q366"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps122"
question_number: 23
question_label: "12.2 Exercise 23"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q366.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 637 / book p. 628)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $f(x,y) = \tan^{-1}(y^2/x)$, find $f_x(\sqrt{5},-2)$ and $f_y(\sqrt{5},-2)$.

## Hint

$(\arctan u)' = \frac{u'}{1+u^2}$ with $u = y^2/x$.

## Solution

$$f_x = \frac{-y^2/x^2}{1+y^4/x^2} = -\frac{y^2}{x^2+y^4}, \qquad f_y = \frac{2y/x}{1+y^4/x^2} = \frac{2xy}{x^2+y^4}.$$

At $(\sqrt{5},-2)$: $x^2+y^4 = 5+16 = 21$, so

$$f_x = -\frac{4}{21}, \qquad f_y = \frac{2\sqrt{5}(-2)}{21} = -\frac{4\sqrt{5}}{21}.$$
