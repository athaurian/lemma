---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q249"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 23
question_label: "9.2 Exercise 23"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

23. Show that $\displaystyle\sum_{k=1}^{\infty} \ln \frac{k}{k+1}$ diverges. *Hint:* Obtain a formula for $S_n$.

## Hint

Use $\ln \frac{k}{k+1} = \ln k - \ln(k+1)$ and telescope.

## Solution

Since $\ln \frac{k}{k+1} = \ln k - \ln(k+1)$, the $n$-th partial sum telescopes:

$$S_n = \sum_{k=1}^{n} \big(\ln k - \ln(k+1)\big) = \ln 1 - \ln(n+1) = -\ln(n+1).$$

As $n \to \infty$, $\ln(n+1) \to \infty$, so $S_n \to -\infty$. The sequence of partial sums does not converge to a finite number, hence the series diverges.
