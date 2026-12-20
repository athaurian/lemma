---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q176"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 30
question_label: "Sample Test 30"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-32, indicate whether the given series converges or diverges and give a reason for your conclusion.

$$\sum_{n=2}^{\infty}\left(1 - \frac{1}{n}\right)^n$$

## Hint

Find the limit of the $n$th term, using $\left(1 - \frac{1}{n}\right)^n \to e^{-1}$.

## Solution

The $n$th term is $a_n = \left(1 - \frac{1}{n}\right)^n$. Write
$$\ln a_n = n\ln\left(1 - \frac{1}{n}\right) = -\frac{\ln\left(1 - \frac{1}{n}\right)}{-\frac{1}{n}} \to -1,$$
using $\lim_{t \to 0}\frac{\ln(1+t)}{t} = 1$ with $t = -\frac{1}{n}$. Hence $a_n \to e^{-1} \ne 0$.

Since the terms do not tend to $0$, the series diverges by the $n$th term test.
