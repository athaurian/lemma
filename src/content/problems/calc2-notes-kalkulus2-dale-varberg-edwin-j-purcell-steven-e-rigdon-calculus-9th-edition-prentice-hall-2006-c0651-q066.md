---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q066"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 66
question_label: "12.6 Exercise 30"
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

30. Show that if $w=f(r-s,s-t,t-r)$ then
$$\frac{\partial w}{\partial r}+\frac{\partial w}{\partial s}+\frac{\partial w}{\partial t}=0$$

## Hint

Name the three arguments $u=r-s$, $v=s-t$, $p=t-r$ and use the Chain Rule.

## Solution

Let $w=f(u,v,p)$ with $u=r-s$, $v=s-t$, $p=t-r$. Then
$$\frac{\partial w}{\partial r}=f_{u}-f_{p},\qquad \frac{\partial w}{\partial s}=-f_{u}+f_{v},\qquad \frac{\partial w}{\partial t}=-f_{v}+f_{p}.$$
Adding the three equations,
$$\frac{\partial w}{\partial r}+\frac{\partial w}{\partial s}+\frac{\partial w}{\partial t}=0.$$