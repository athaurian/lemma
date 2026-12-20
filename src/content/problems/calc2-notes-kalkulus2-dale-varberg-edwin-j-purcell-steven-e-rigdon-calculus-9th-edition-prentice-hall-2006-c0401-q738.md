---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q738"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 38
question_label: "8.1 Exercise 38"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q738.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 437)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

For Problems 38-41, plot the numerator $f(x)$ and the denominator $g(x)$ in the same graph window for each of these domains: $-1\le x\le 1$, $-0.1\le x\le 0.1$, and $-0.01\le x\le 0.01$. From the plot, estimate the values of $f'(x)$ and $g'(x)$ and use these to approximate the given limit.

$$\lim_{x\to 0}\frac{3x-\sin x}{x}$$

## Hint

Here $f(x)=3x-\sin x$ and $g(x)=x$. Both graphs pass through the origin, and the limit is the ratio of their slopes there.

## Solution

With $f(x)=3x-\sin x$ and $g(x)=x$, both graphs pass through $(0,0)$ and look nearly straight near the origin in each window. The slopes at $0$ are

$$f'(0)=3-\cos 0=2,\qquad g'(0)=1,$$

so the limit is approximately $2/1=2$. l'Hôpital's Rule confirms this:

$$\lim_{x\to 0}\frac{3x-\sin x}{x}=\lim_{x\to 0}\frac{3-\cos x}{1}=2.$$

$$\boxed{2}$$