---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q285"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 33
question_label: "4.1 Exercise 33"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q285.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 231)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In statistics we define the **mean** $\bar{x}$ and the **variance** $s^2$ of a sequence of numbers $x_1, x_2, \ldots, x_n$ by
$$\bar{x} = \frac1n\sum_{i=1}^n x_i, \qquad s^2 = \frac1n\sum_{i=1}^n (x_i - \bar{x})^2.$$
Find $\bar{x}$ and $s^2$ for the sequence of numbers $2, 5, 7, 8, 9, 10, 14$.

## Hint

Add the numbers, divide by 7, then average the squared deviations.

## Solution

The sum is $2+5+7+8+9+10+14 = 55$, so
$$\bar{x} = \frac{55}{7} \approx 7.857.$$
The squared deviations are
$$\left(\frac{41}{7}\right)^2, \left(\frac{20}{7}\right)^2, \left(\frac{6}{7}\right)^2, \left(\frac{1}{7}\right)^2, \left(\frac{8}{7}\right)^2, \left(\frac{15}{7}\right)^2, \left(\frac{43}{7}\right)^2,$$
whose sum is $\frac{4256}{49}$. Hence
$$s^2 = \frac{1}{7}\cdot\frac{4256}{49} = \frac{608}{49} \approx \boxed{12.408}.$$
