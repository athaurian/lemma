---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q296"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps131"
question_number: 296
question_label: "13.1 Exercise 24"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 689)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $m\le f(x,y)\le M$ on $R$. Show that
$$mA(R)\le \iint_{R}f(x,y)\,dA\le MA(R).$$

## Hint

Apply the comparison property to the constant functions $m$ and $M$.

## Solution

Since $m\le f(x,y)\le M$ on $R$, the comparison property of double integrals gives
$$\iint_{R}m\,dA\le\iint_{R}f(x,y)\,dA\le\iint_{R}M\,dA.$$
The integrals of the constants are $m\,A(R)$ and $M\,A(R)$, so
$$mA(R)\le\iint_{R}f(x,y)\,dA\le MA(R).$$
This also shows that $f$ is integrable when it is bounded and continuous (or piecewise continuous).
