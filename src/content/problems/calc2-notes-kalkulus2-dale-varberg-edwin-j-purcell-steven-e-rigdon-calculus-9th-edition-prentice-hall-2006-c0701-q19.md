---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q19"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 19
question_label: "13.4 Exercise 19"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 19-26, evaluate by using polar coordinates. Sketch the region of integration first.

$$\iint_S e^{x^2+y^2}\,dA,$$ where $S$ is the region enclosed by $x^2+y^2=4$.

## Hint

On $x^2+y^2=4$ we have $r=2$, and $e^{x^2+y^2}=e^{r^2}$.

## Solution

The region is the disk $0\le r\le 2$, $0\le\theta\le 2\pi$. $$\iint_S e^{x^2+y^2}\,dA = \int_0^{2\pi}\int_0^2 e^{r^2}r\,dr\,d\theta = 2\pi\cdot\frac{1}{2}\left[e^{r^2}\right]_0^2 = \boxed{\pi(e^4-1)}$$
