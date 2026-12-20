---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q237"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 40
question_label: "4.7 Concepts Test 40"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 271)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\lim_{n \to \infty} \sum_{i=1}^{n} \sin\left(\frac{2i}{n}\right)\cdot\frac{2}{n} = \int_0^2 \sin x\,dx.$$

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Match the sum with a right-endpoint Riemann sum.

## Solution

**True.** With $\Delta x = \frac{2}{n}$ and right endpoints $x_i = \frac{2i}{n}$, the sum is the right Riemann sum of $\sin x$ on $[0,2]$:
$$\sum_{i=1}^{n} \sin(x_i)\,\Delta x.$$
Since $\sin x$ is continuous, these sums converge to $\int_0^2 \sin x\,dx$.
