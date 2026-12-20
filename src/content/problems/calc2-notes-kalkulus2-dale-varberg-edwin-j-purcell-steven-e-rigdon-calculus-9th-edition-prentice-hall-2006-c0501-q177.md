---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q177"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 31
question_label: "Sample Test 31"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q177.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-32, indicate whether the given series converges or diverges and give a reason for your conclusion.

$$\sum_{n=1}^{\infty} n^2\left(\frac{2}{3}\right)^n$$

## Hint

Apply the ratio test.

## Solution

Let $a_n = n^2\left(\frac{2}{3}\right)^n$. Then
$$\frac{a_{n+1}}{a_n} = \frac{(n+1)^2}{n^2}\cdot\frac{2}{3} = \left(1+\frac{1}{n}\right)^2\cdot\frac{2}{3} \to \frac{2}{3}.$$
Since $\frac{2}{3} < 1$, the ratio test shows that the series converges. (The root test also works: $\sqrt[n]{n^2(2/3)^n} = (\sqrt[n]{n})^2\cdot\frac{2}{3} \to \frac{2}{3} < 1$.)
