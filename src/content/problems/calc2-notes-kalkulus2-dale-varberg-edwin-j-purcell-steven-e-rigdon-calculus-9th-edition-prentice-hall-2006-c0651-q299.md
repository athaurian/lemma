---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q299"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps131"
question_number: 299
question_label: "13.1 Exercise 27"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q299.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 689)"
rubric_files: []
has_diagram: false
---

## Problem

Recall that $[x]$ is the greatest integer function. For $R$ of Figure 8, evaluate:
(a) $\displaystyle\iint_{R}[x][y]\,dA$
(b) $\displaystyle\iint_{R}([x]+[y])\,dA$

## Hint

On $R=[-2,2]\times[0,3]$ the factor $[x]$ is constant on each unit interval, and so is $[y]$. The integral of a product of a function of $x$ and a function of $y$ factors.

## Solution

On $R=[-2,2]\times[0,3]$,
$$\int_{-2}^{2}[x]\,dx=(-2)(1)+(-1)(1)+0(1)+1(1)=-2,\qquad \int_{0}^{3}[y]\,dy=0+1+2=3.$$

(a)
$$\iint_{R}[x][y]\,dA=\left(\int_{-2}^{2}[x]\,dx\right)\left(\int_{0}^{3}[y]\,dy\right)=(-2)(3)=-6.$$

(b)
$$\iint_{R}([x]+[y])\,dA=3\int_{-2}^{2}[x]\,dx+4\int_{0}^{3}[y]\,dy=3(-2)+4(3)=6.$$
