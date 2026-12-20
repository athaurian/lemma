---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q151"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 5
question_label: "Sample Test 5"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q151.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, determine whether the given sequence converges or diverges, and if it converges, find $\lim_{n \to \infty} a_n$.

$$a_n = \sqrt[n]{n}$$

## Hint

Write $\sqrt[n]{n} = e^{(\ln n)/n}$ and use $\frac{\ln n}{n} \to 0$.

## Solution

Write
$$\sqrt[n]{n} = n^{1/n} = e^{(\ln n)/n}.$$
By l'Hôpital's Rule applied to $\frac{\ln x}{x}$,
$$\lim_{x \to \infty} \frac{\ln x}{x} = \lim_{x \to \infty} \frac{1/x}{1} = 0,$$
so $(\ln n)/n \to 0$. By continuity of the exponential,
$$\lim_{n \to \infty} \sqrt[n]{n} = e^0 = 1.$$
The sequence converges to $1$.
