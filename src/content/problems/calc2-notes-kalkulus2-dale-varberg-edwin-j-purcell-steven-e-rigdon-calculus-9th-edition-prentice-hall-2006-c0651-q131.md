---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q131"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 131
question_label: "12.8 Exercise 31"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q131.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

31. Find the least-squares line (Problem 30) for the data $(3,2)$, $(4,3)$, $(5,4)$, $(6,4)$, and $(7,5)$.

## Hint

Use $m=\dfrac{n\sum x_iy_i-\sum x_i\sum y_i}{n\sum x_i^{2}-(\sum x_i)^{2}}$ and $b=\dfrac{1}{n}\left(\sum y_i-m\sum x_i\right)$ with $n=5$.

## Solution

The data give
$$\sum x_i=25,\qquad \sum y_i=18,\qquad \sum x_i^{2}=135,\qquad \sum x_iy_i=97,\qquad n=5.$$
Then
$$m=\frac{5\cdot 97-25\cdot 18}{5\cdot 135-25^{2}}=\frac{485-450}{675-625}=\frac{35}{50}=\frac{7}{10},$$
and
$$b=\frac{1}{5}\left(18-\frac{7}{10}\cdot 25\right)=\frac{1}{5}\left(18-17.5\right)=\frac{1}{10}.$$
The least-squares line is
$$y=\frac{7}{10}x+\frac{1}{10}.$$
