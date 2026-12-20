---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q115"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 115
question_label: "12.8 Exercise 15"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q115.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

15. Express a positive number $N$ as a sum of three positive numbers such that the product of these three numbers is a maximum.

## Hint

Maximize $P=abc$ subject to $a+b+c=N$. The Lagrange equations give $a=b=c$.

## Solution

Maximize $P=abc$ subject to $a+b+c=N$. Setting $\nabla P=\lambda\nabla g$:
$$bc=\lambda,\qquad ac=\lambda,\qquad ab=\lambda.$$
Multiplying the first equation by $a$, the second by $b$ and the third by $c$ gives $abc=\lambda a=\lambda b=\lambda c$. At the maximum the product is positive, so $\lambda\ne 0$ and $a=b=c$. Then $3a=N$, that is
$$a=b=c=\frac{N}{3},$$
and the maximum product is
$$P=\left(\frac{N}{3}\right)^{3}=\frac{N^{3}}{27}.$$
This point is a maximum because $P=ab(N-a-b)$ equals zero on the boundary of the triangle $a\ge 0$, $b\ge 0$, $a+b\le N$ and is positive inside.
