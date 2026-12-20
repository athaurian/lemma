---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q149"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 3
question_label: "Sample Test 3"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q149.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, determine whether the given sequence converges or diverges, and if it converges, find $\lim_{n \to \infty} a_n$.

$$a_n = \left(1 + \frac{4}{n}\right)^n$$

## Hint

Take logarithms and use $\lim_{t \to 0} \frac{\ln(1+t)}{t} = 1$, or recognize the standard limit $\left(1 + \frac{r}{n}\right)^n \to e^r$.

## Solution

Let $L = \lim_{n \to \infty} \left(1 + \frac{4}{n}\right)^n$ and take logarithms:
$$\ln a_n = n\ln\left(1 + \frac{4}{n}\right) = 4 \cdot \frac{\ln\left(1 + \frac{4}{n}\right)}{\frac{4}{n}}.$$
With $t = 4/n \to 0$ and $\lim_{t \to 0} \frac{\ln(1+t)}{t} = 1$, the right-hand side tends to $4 \cdot 1 = 4$. Therefore
$$\lim_{n \to \infty} a_n = e^4.$$
The sequence converges to $e^4$.
