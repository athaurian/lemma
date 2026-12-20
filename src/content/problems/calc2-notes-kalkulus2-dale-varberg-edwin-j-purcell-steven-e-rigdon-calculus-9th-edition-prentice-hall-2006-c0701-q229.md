---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q229"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 6
question_label: "13.10 Sample Test Problem 6"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q229.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 5-8, rewrite the iterated integral with the indicated order of integration. Make a sketch first.
$$\int_0^1\int_0^{\cos^{-1} y} f(x,y)\,dx\,dy;\ dy\,dx$$

## Hint

$y = \cos x$ on $0\le x\le \pi/2$ is the same curve as $x = \cos^{-1} y$ on $0\le y\le 1$.

## Solution

The region is $0\le y\le 1$ with $0\le x\le \cos^{-1} y$. Because $y = \cos x$ maps $0\le x\le\pi/2$ onto $0\le y\le 1$, the region is also described by $0\le x\le\pi/2$ with $0\le y\le\cos x$. Hence
$$\int_0^1\int_0^{\cos^{-1} y} f(x,y)\,dx\,dy = \int_0^{\pi/2}\int_0^{\cos x} f(x,y)\,dy\,dx.$$
