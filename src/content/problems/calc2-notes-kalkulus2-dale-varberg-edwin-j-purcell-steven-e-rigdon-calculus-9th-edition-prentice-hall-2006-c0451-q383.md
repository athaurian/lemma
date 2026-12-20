---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q383"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 10
question_label: "9.5 Exercise 10"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q383.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 487)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-12, show that each series converges absolutely.

$$\sum_{n=1}^{\infty} (-1)^{n+1} \frac{n^2}{e^n}$$

## Hint

Compare the series of absolute values with a known convergent series, or apply the Ratio Test to it.

## Solution

Apply the Ratio Test to $|a_n| = \frac{n^2}{e^n}$:
$$\lim_{n\to\infty} \frac{|a_{n+1}|}{|a_n|} = \lim_{n\to\infty} \frac{(n+1)^2}{e^{n+1}} \cdot \frac{e^n}{n^2} = \frac{1}{e} \lim_{n\to\infty} \left(\frac{n+1}{n}\right)^2 = \frac{1}{e} < 1.$$
The series of absolute values converges, so the series converges absolutely.
