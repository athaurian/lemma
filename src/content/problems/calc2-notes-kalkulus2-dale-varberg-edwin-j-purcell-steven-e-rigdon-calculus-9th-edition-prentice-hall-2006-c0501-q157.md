---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q157"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 11
question_label: "Sample Test 11"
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

$$\ln\frac{1}{2} + \ln\frac{2}{3} + \ln\frac{3}{4} + \cdots$$

## Hint

Combine the logarithms of the partial sum into one logarithm, or note that the $k$th term is $\ln\frac{k}{k+1}$.

## Solution

The $k$th term is $\ln\frac{k}{k+1}$, so the $n$th partial sum is
$$S_n = \sum_{k=1}^{n}\ln\frac{k}{k+1} = \ln\left(\prod_{k=1}^{n}\frac{k}{k+1}\right) = \ln\frac{1}{n+1}.$$
The product telescopes to $\frac{1}{n+1}$. As $n \to \infty$, $\frac{1}{n+1} \to 0^+$, so
$$S_n = \ln\frac{1}{n+1} \to -\infty.$$
The series diverges (to $-\infty$).
