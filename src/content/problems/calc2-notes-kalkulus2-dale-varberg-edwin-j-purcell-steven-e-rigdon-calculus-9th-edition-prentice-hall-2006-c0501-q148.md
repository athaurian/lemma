---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q148"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 2
question_label: "Sample Test 2"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q148.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, determine whether the given sequence converges or diverges, and if it converges, find $\lim_{n \to \infty} a_n$.

$$a_n = \frac{\ln n}{\sqrt{n}}$$

## Hint

Treat it as $f(x) = \frac{\ln x}{\sqrt{x}}$ and apply l'Hôpital's Rule to the continuous version.

## Solution

Consider $f(x) = \frac{\ln x}{\sqrt{x}}$ for $x > 0$. Both $\ln x$ and $\sqrt{x}$ tend to $\infty$, so l'Hôpital's Rule applies:
$$\lim_{x \to \infty} \frac{\ln x}{\sqrt{x}} = \lim_{x \to \infty} \frac{1/x}{\frac{1}{2\sqrt{x}}} = \lim_{x \to \infty} \frac{2\sqrt{x}}{x} = \lim_{x \to \infty} \frac{2}{\sqrt{x}} = 0.$$
The sequence is the restriction of $f$ to integers, so it converges with
$$\lim_{n \to \infty} a_n = 0.$$
