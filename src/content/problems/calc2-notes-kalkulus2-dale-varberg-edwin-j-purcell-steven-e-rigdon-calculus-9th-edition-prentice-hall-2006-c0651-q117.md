---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q117"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 117
question_label: "12.8 Exercise 17"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q117.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

17. Find the dimensions of the closed rectangular box of volume $V_0$ with minimum surface area.

## Hint

Minimize $S=2(ab+bc+ca)$ subject to $abc=V_0$. The Lagrange equations, multiplied by $a$, $b$, $c$, give $a=b=c$.

## Solution

Let $a$, $b$, $c$ be the edge lengths and $V_0$ the fixed volume. Minimize $S=2(ab+bc+ca)$ subject to $abc=V_0$.

From $\nabla S=\lambda\nabla g$ with $g=abc$:
$$2(b+c)=\lambda bc,\qquad 2(a+c)=\lambda ac,\qquad 2(a+b)=\lambda ab.$$
Multiplying by $a$, $b$, $c$ respectively gives
$$2a(b+c)=2b(a+c)=2c(a+b),$$
that is $ab+ac=ab+bc=ac+bc$, which forces $a=b=c$. Then $a^{3}=V_0$, so the box is a **cube of edge $V_0^{1/3}$**, with minimum surface area $6V_0^{2/3}$.
