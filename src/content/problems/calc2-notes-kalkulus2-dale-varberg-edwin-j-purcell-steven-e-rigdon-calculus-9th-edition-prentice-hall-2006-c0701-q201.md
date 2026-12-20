---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q201"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 20
question_label: "13.9 Exercise 20"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q201.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-20, use a transformation to evaluate the given double integral over the region $R$ which is the triangle with vertices $(1,0)$, $(4,0)$, and $(4,3)$.

$$\iint_R (2x-y)\cos(y-2x)\,dA$$

## Hint

$\cos(y-2x) = \cos(2x-y)$, and with $u = 2x-y$, $v = x$ the integral becomes $\int\int u\cos u\,du\,dv$ over the triangle $1 \le v \le 4$, $v+1 \le u \le 2v$.

## Solution

Since $\cos(y-2x) = \cos(2x-y)$, take $u = 2x-y$ and $v = x$, as in Exercise 19. Then $J = 1$ and the region is $1 \le v \le 4$, $v+1 \le u \le 2v$, so

$$\iint_R (2x-y)\cos(y-2x)\,dA = \int_1^4\int_{v+1}^{2v} u\cos u\,du\,dv.$$

Since $\int u\cos u\,du = \cos u + u\sin u$,

$$= \int_1^4\left[\cos(2v) + 2v\sin(2v) - \cos(v+1) - (v+1)\sin(v+1)\right]dv.$$

Evaluating with integration by parts,

$$= \boxed{-4\cos 8 + 5\cos 5 + \sin 8 - 2\sin 5 - \cos 2 + \sin 2} \approx 6.233.$$
