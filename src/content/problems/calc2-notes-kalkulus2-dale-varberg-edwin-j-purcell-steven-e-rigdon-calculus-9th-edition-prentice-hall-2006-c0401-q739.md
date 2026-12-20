---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q739"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 39
question_label: "8.1 Exercise 39"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q739.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 437)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

For Problems 38-41, plot the numerator $f(x)$ and the denominator $g(x)$ in the same graph window for each of these domains: $-1\le x\le 1$, $-0.1\le x\le 0.1$, and $-0.01\le x\le 0.01$. From the plot, estimate the values of $f'(x)$ and $g'(x)$ and use these to approximate the given limit.

$$\lim_{x\to 0}\frac{\sin x/2}{x}$$

## Hint

Here $f(x)=\sin x/2$ and $g(x)=x$. The limit is the ratio of their slopes at the origin.

## Solution

With $f(x)=\sin x/2$ (that is, $\sin(x/2)$) and $g(x)=x$, both graphs pass through the origin. The slopes at $0$ are

$$f'(0)=\frac{1}{2}\cos 0=\frac{1}{2},\qquad g'(0)=1,$$

so the limit is approximately $1/2$. Indeed, with $u=x/2$,

$$\lim_{x\to 0}\frac{\sin(x/2)}{x}=\frac{1}{2}\lim_{u\to 0}\frac{\sin u}{u}=\frac{1}{2}.$$

Reading the numerator instead as $(\sin x)/2$ gives $\frac{1}{2}\lim_{x\to 0}\frac{\sin x}{x}=\frac{1}{2}$, the same value.

$$\boxed{\frac{1}{2}}$$