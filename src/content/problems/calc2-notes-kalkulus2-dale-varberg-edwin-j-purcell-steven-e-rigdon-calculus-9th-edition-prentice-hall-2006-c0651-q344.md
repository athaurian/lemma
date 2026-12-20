---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q344"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 344
question_label: "13.2 Exercise 41"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 693)"
rubric_files: []
has_diagram: false
---

## Problem

Prove the Cauchy-Schwarz Inequality for Integrals:
$$\left[\int_a^b f(x)g(x)\,dx\right]^2\le \int_a^b f^2(x)\,dx \int_a^b g^2(x)\,dx$$
Hint: Consider the double integral of $F(x,y)=[f(x)g(y)-f(y)g(x)]^2$ over the rectangle $R=\{(x,y):a\le x\le b,\ a\le y\le b\}$.

## Hint

Expand the square and integrate each term over the square $R$.

## Solution

Let $R=[a,b]\times[a,b]$. Since $F(x,y)=[f(x)g(y)-f(y)g(x)]^2\ge 0$, the comparison property gives $\iint_R F\,dA\ge 0$. Expanding the square,
$$F = f^2(x)g^2(y)-2f(x)g(x)f(y)g(y)+f^2(y)g^2(x).$$
Because the limits are constant, each term factors:
$$\iint_R f^2(x)g^2(y)\,dA = \left(\int_a^b f^2\right)\left(\int_a^b g^2\right),$$
$$\iint_R f^2(y)g^2(x)\,dA = \left(\int_a^b f^2\right)\left(\int_a^b g^2\right),$$
$$\iint_R 2f(x)g(x)f(y)g(y)\,dA = 2\left(\int_a^b fg\right)^2.$$
Therefore
$$0\le \iint_R F\,dA = 2\left(\int_a^b f^2\right)\left(\int_a^b g^2\right)-2\left(\int_a^b fg\right)^2,$$
which is exactly
$$\left[\int_a^b f(x)g(x)\,dx\right]^2\le \int_a^b f^2(x)\,dx \int_a^b g^2(x)\,dx.$$
