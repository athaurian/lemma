---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q162"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 16
question_label: "Sample Test 16"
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

In Problems 9-18, determine whether the given series converges or diverges and, if it converges, find its sum.

$$\sum_{k=1}^{\infty}\left(\frac{1}{\ln 2}\right)^k$$

## Hint

Compare the ratio $\frac{1}{\ln 2}$ with $1$, using $\ln 2 < 1$.

## Solution

This is a geometric series with ratio $r = \frac{1}{\ln 2}$. Since $e > 2$, we have $\ln 2 < \ln e = 1$, hence
$$r = \frac{1}{\ln 2} > 1.$$
The terms $\left(\frac{1}{\ln 2}\right)^k$ grow without bound and do not tend to $0$. The series diverges. (Equivalently, a geometric series diverges when $|r| \ge 1$.)
