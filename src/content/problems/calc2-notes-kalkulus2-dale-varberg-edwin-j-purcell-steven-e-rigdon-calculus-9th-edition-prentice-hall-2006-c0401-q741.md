---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q741"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 41
question_label: "8.1 Exercise 41"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q741.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 437)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

For Problems 38-41, plot the numerator $f(x)$ and the denominator $g(x)$ in the same graph window for each of these domains: $-1\le x\le 1$, $-0.1\le x\le 0.1$, and $-0.01\le x\le 0.01$. From the plot, estimate the values of $f'(x)$ and $g'(x)$ and use these to approximate the given limit.

$$\lim_{x\to 0}\frac{e^x-1}{e^{-x}-1}$$

## Hint

Here $f(x)=e^x-1$ and $g(x)=e^{-x}-1$. Both graphs pass through the origin, and the limit is the ratio of their slopes there.

## Solution

With $f(x)=e^x-1$ and $g(x)=e^{-x}-1$, the slopes at $0$ are

$$f'(0)=e^0=1,\qquad g'(0)=-e^{0}=-1,$$

so the limit is approximately $-1$. l'Hôpital's Rule confirms this:

$$\lim_{x\to 0}\frac{e^x-1}{e^{-x}-1}=\lim_{x\to 0}\frac{e^x}{-e^{-x}}=\frac{1}{-1}=-1.$$

$$\boxed{-1}$$