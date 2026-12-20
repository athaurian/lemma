---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q040"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 40
question_label: "12.6 Exercise 4"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q040.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, find $dw/dt$ by using the Chain Rule. Express your final answer in terms of $t$.

4. $w=\ln(x/y)$; $x=\tan t$, $y=\sec^{2}t$

## Hint

Write $w=\ln x-\ln y$ first, then differentiate along the path.

## Solution

Since $w=\ln x-\ln y$,
$$\frac{dw}{dt}=\frac{1}{x}\frac{dx}{dt}-\frac{1}{y}\frac{dy}{dt}.$$
Here $x'=\sec^{2}t$ and $y'=2\sec^{2}t\tan t$, so
$$\frac{dw}{dt}=\frac{\sec^{2}t}{\tan t}-\frac{2\sec^{2}t\tan t}{\sec^{2}t}=\frac{\sec^{2}t}{\tan t}-2\tan t.$$
Because $\sec^{2}t/\tan t=1/(\sin t\cos t)$ and $2\tan t=2\sin t/\cos t$,
$$\frac{dw}{dt}=\frac{1-2\sin^{2}t}{\sin t\cos t}=\frac{\cos 2t}{\sin t\cos t}=2\cot 2t.$$