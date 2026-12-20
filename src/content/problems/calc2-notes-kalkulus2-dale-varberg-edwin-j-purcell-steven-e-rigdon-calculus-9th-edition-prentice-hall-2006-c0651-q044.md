---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q044"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 44
question_label: "12.6 Exercise 8"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q044.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-12, find $\partial w/\partial t$ by using the Chain Rule. Express your final answer in terms of $s$ and $t$.

8. $w=x^{2}-y\ln x$; $x=s/t$, $y=s^{2}t$

## Hint

Use $\partial w/\partial t=w_{x}x_{t}+w_{y}y_{t}$ with $w_{x}=2x-y/x$ and $w_{y}=-\ln x$.

## Solution

By the Chain Rule,
$$\frac{\partial w}{\partial t}=\left(2x-\frac{y}{x}\right)\left(-\frac{s}{t^{2}}\right)+(-\ln x)(s^{2}).$$
With $x=s/t$ and $y=s^{2}t$, we have $y/x=st^{2}$, so
$$\frac{\partial w}{\partial t}=\left(\frac{2s}{t}-st^{2}\right)\left(-\frac{s}{t^{2}}\right)-s^{2}\ln\frac{s}{t}.$$
Expanding,
$$\frac{\partial w}{\partial t}=-\frac{2s^{2}}{t^{3}}+s^{2}-s^{2}\ln\frac{s}{t}=s^{2}\left(1-\frac{2}{t^{3}}-\ln\frac{s}{t}\right).$$