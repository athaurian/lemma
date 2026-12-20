---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q169"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 23
question_label: "Sample Test 23"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q169.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-32, indicate whether the given series converges or diverges and give a reason for your conclusion.

$$\sum_{n=1}^{\infty} \frac{2^n + 3^n}{4^n}$$

## Hint

Split into $\sum\left(\frac{1}{2}\right)^n + \sum\left(\frac{3}{4}\right)^n$.

## Solution

Split the term:
$$\sum_{n=1}^{\infty}\frac{2^n+3^n}{4^n} = \sum_{n=1}^{\infty}\left(\frac{1}{2}\right)^n + \sum_{n=1}^{\infty}\left(\frac{3}{4}\right)^n.$$
These are two geometric series with ratios $\frac{1}{2}$ and $\frac{3}{4}$, both of absolute value less than $1$. Each converges, hence so does the original series. Its sum is
$$\frac{\frac{1}{2}}{1-\frac{1}{2}} + \frac{\frac{3}{4}}{1-\frac{3}{4}} = 1 + 3 = 4.$$
