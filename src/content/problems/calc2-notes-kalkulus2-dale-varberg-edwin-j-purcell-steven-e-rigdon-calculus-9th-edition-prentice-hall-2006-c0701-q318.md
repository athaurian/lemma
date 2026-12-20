---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q318"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 17
question_label: "14.2 Exercise 17"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q318.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the mass of a wire with the shape of the curve $y = x^2$ between $(-2,4)$ and $(2,4)$ if the density is given by $\delta(x,y) = k|x|$.

## Hint

Mass is $\int_C \delta\,ds$ with $ds = \sqrt{1+4x^2}\,dx$. Use the symmetry in $x$.

## Solution

With $y = x^2$, $ds = \sqrt{1+4x^2}\,dx$, so
$$m = \int_{-2}^{2} k|x|\sqrt{1+4x^2}\,dx = 2k\int_0^2 x\sqrt{1+4x^2}\,dx.$$
Let $u = 1+4x^2$, $du = 8x\,dx$:
$$m = 2k\cdot\frac{1}{8}\cdot\frac{2}{3}\left[(1+4x^2)^{3/2}\right]_0^2 = \frac{k}{6}(17^{3/2}-1) = \frac{k(17\sqrt{17}-1)}{6}.$$
