---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q118"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 118
question_label: "12.8 Exercise 18"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q118.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

18. Find the dimensions of the rectangular box of volume $V_0$ for which the sum of the edge lengths is least.

## Hint

The sum of the twelve edge lengths is $4(a+b+c)$. Minimize it subject to $abc=V_0$.

## Solution

The sum of all edge lengths is $L=4(a+b+c)$ with $abc=V_0$. Lagrange's equations for $L$ and $g=abc$ are
$$4=\lambda bc,\qquad 4=\lambda ac,\qquad 4=\lambda ab.$$
Multiplying by $a$, $b$, $c$ gives $4a=4b=4c=\lambda abc$, so $a=b=c$. Then $a^{3}=V_0$ and the box is a **cube of edge $V_0^{1/3}$**, with minimum edge-length sum $12V_0^{1/3}$.
