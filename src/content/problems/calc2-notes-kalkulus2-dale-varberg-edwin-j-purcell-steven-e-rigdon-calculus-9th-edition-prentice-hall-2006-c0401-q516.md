---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q516"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 42
question_label: "7.6 Exercise 42"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q516.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 41-48, the density of a rod is given. Find $c$ so that the mass from 0 to $c$ is equal to 1. Whenever possible find an exact solution. If this is not possible, find an approximation for $c$. (See Examples 4 and 5).

$$\delta(x) = \frac{2}{x^2+1}$$

## Hint

Integrate the density and set the mass equal to 1.

## Solution

The mass from 0 to $c$ is

$$\int_0^c \frac{2\,dx}{x^2+1} = 2\arctan c.$$

Setting $2\arctan c = 1$ gives

$$\boxed{c = \tan\frac12 \approx 0.5463}$$
