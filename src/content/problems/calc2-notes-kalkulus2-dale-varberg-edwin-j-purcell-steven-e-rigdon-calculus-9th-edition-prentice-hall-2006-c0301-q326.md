---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q326"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q326.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-28, find a formula for $f^{-1}(x)$ and then verify that $f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$ (see Examples 2 and 3).

$$f(x) = \sqrt{\frac{1}{x - 2}}$$

## Hint

Square both sides and solve for $x$, noting that the domain $x > 2$ gives range $y > 0$.

## Solution

The domain of $f$ is $x > 2$ and its range is $y > 0$. Set $y = \sqrt{\frac{1}{x - 2}}$, so
$$y^2 = \frac{1}{x - 2}, \qquad x - 2 = \frac{1}{y^2}, \qquad x = 2 + \frac{1}{y^2}.$$
Since $y > 0$, the inverse is
$$f^{-1}(x) = 2 + \frac{1}{x^2}, \qquad x > 0.$$

Verification, for $x > 2$ and for $x > 0$:
$$f^{-1}(f(x)) = 2 + \frac{1}{\frac{1}{x-2}} = 2 + (x - 2) = x, \qquad f(f^{-1}(x)) = \sqrt{\frac{1}{\left(2 + \frac{1}{x^2}\right) - 2}} = \sqrt{x^2} = |x| = x.$$

$$\boxed{f^{-1}(x) = 2 + \frac{1}{x^2}, \quad x > 0}$$
