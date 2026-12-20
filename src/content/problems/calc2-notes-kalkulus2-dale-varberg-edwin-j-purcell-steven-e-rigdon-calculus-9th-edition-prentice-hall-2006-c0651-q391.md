---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q391"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 391
question_label: "13.3 Exercise 46"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $f(x,y)$ is a continuous function defined on a region $R$ that is closed and bounded. Show that there is an ordered pair $(a,b)$ in $R$ such that
$$\iint_{R}f(x,y)\,dA=f(a,b)A(R).$$
This result is called the Mean Value Theorem for Double Integrals. Hint: You will need the Intermediate Value Theorem (Theorem 1.6F).

## Hint

Bound the integral between $mA(R)$ and $MA(R)$, where $m$ and $M$ are the extreme values of $f$ on $R$.

## Solution

Since $f$ is continuous on the closed bounded region $R$, it attains a global minimum $m$ and a global maximum $M$ on $R$ (Extreme Value Theorem). Hence $m\le f(x,y)\le M$ on $R$, and by the comparison property (Problem 24),
$$m\,A(R)\le\iint_{R}f(x,y)\,dA\le M\,A(R),$$
so
$$m\le\frac{1}{A(R)}\iint_{R}f(x,y)\,dA\le M.$$
Choose points $P_1,P_2\in R$ with $f(P_1)=m$ and $f(P_2)=M$. Since $R$ is a region (connected) and $f$ is continuous, the Intermediate Value Theorem applied along a path in $R$ from $P_1$ to $P_2$ gives a point $(a,b)\in R$ with
$$f(a,b)=\frac{1}{A(R)}\iint_{R}f(x,y)\,dA.$$
Multiplying by $A(R)$ gives the desired result.
