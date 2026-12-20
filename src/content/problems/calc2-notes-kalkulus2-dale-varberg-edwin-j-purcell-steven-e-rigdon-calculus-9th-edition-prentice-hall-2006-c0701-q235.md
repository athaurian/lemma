---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q235"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 12
question_label: "13.10 Sample Test Problem 12"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q235.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate $\iint_S \frac{1}{x^2+y^2}\,dA$, where $S$ is the region between the circles $x^2+y^2 = 4$ and $x^2+y^2 = 9$.

## Hint

Use polar coordinates: the annulus is $2\le r\le 3$, $0\le\theta\le 2\pi$, and $dA = r\,dr\,d\theta$.

## Solution

In polar coordinates $x^2+y^2 = r^2$ and $dA = r\,dr\,d\theta$, with $2\le r\le 3$ and $0\le\theta\le 2\pi$:
$$\iint_S \frac{1}{x^2+y^2}\,dA = \int_0^{2\pi}\int_2^3 \frac{1}{r^2}\,r\,dr\,d\theta = 2\pi\left[\ln r\right]_2^3 = \boxed{2\pi\ln\frac{3}{2}}$$
