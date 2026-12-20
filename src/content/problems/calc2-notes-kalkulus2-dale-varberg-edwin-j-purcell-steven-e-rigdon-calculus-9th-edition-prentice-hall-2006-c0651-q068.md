---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q068"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 68
question_label: "12.6 Exercise 32"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 661)"
rubric_files: []
has_diagram: false
---

## Problem

32. Call a function $f(x,y)$ *homogeneous of degree 1* if $f(tx,ty)=tf(x,y)$ for all $t>0$. For example, $f(x,y)=x+ye^{y/x}$ satisfies this criterion. Prove **Euler's Theorem** that such a function satisfies
$$f(x,y)=x\frac{\partial f}{\partial x}+y\frac{\partial f}{\partial y}$$

## Hint

Differentiate both sides of $f(tx,ty)=tf(x,y)$ with respect to $t$, then set $t=1$.

## Solution

Fix $(x,y)$ and differentiate $f(tx,ty)=tf(x,y)$ with respect to $t$, using the Chain Rule on the left side:
$$x\,f_{x}(tx,ty)+y\,f_{y}(tx,ty)=f(x,y).$$
Setting $t=1$ gives
$$f(x,y)=x\,f_{x}(x,y)+y\,f_{y}(x,y).$$
For the example $f=x+ye^{y/x}$: $f_{x}=1-\frac{y^{2}}{x^{2}}e^{y/x}$ and $f_{y}=e^{y/x}+\frac{y}{x}e^{y/x}$, so $x f_{x}+y f_{y}=x-\frac{y^{2}}{x}e^{y/x}+ye^{y/x}+\frac{y^{2}}{x}e^{y/x}=x+ye^{y/x}=f$.