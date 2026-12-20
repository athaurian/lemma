---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q041"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 41
question_label: "12.6 Exercise 5"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q041.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, find $dw/dt$ by using the Chain Rule. Express your final answer in terms of $t$.

5. $w=\sin(xyz^{2})$; $x=t^{3}$, $y=t^{2}$, $z=t$

## Hint

Use the Chain Rule for three intermediate variables: $dw/dt=w_{x}x'+w_{y}y'+w_{z}z'$.

## Solution

With $w=\sin(xyz^{2})$,
$$\frac{dw}{dt}=\cos(xyz^{2})\left(yz^{2}\,x'+xz^{2}\,y'+2xyz\,z'\right).$$
Here $x'=3t^{2}$, $y'=2t$, $z'=1$, and
$$xyz^{2}=t^{3}\cdot t^{2}\cdot t^{2}=t^{7}.$$
The bracket is
$$t^{2}\cdot t^{2}\cdot 3t^{2}+t^{3}\cdot t^{2}\cdot 2t+2\cdot t^{3}\cdot t^{2}\cdot t=3t^{6}+2t^{6}+2t^{6}=7t^{6},$$
so
$$\frac{dw}{dt}=7t^{6}\cos t^{7}.$$