---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q146"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 42
question_label: "13.7 Exercise 42"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q146.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 722)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $S = \{(x,y,z): x^2/a^2 + y^2/b^2 + z^2/c^2 \le 1\}$. Evaluate

$$\iiint_S (xy + xz + yz)\,dV.$$

## Hint

Exploit symmetry: the ellipsoid is symmetric in each coordinate plane, and each term of the integrand is odd in one of the variables.

## Solution

$S$ is symmetric about the plane $x = 0$ (if $(x,y,z) \in S$, then $(-x,y,z) \in S$). The terms $xy$ and $xz$ are odd functions of $x$, so their integrals over $S$ are zero. Similarly $yz$ is odd in $y$, and $S$ is symmetric about $y = 0$, which gives $\iiint_S yz\,dV = 0$.

Hence

$$\iiint_S (xy + xz + yz)\,dV = 0 + 0 + 0 = \boxed{0}.$$
