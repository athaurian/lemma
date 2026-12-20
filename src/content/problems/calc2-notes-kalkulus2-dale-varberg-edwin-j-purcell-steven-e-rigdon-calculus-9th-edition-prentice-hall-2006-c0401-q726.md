---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q726"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 26
question_label: "8.1 Exercise 26"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q726.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Find $\lim_{x\to 0}\frac{x^2\sin(1/x)}{\tan x}$.

Hint: Begin by deciding why l'Hôpital's Rule is not applicable. Then find the limit by other means.

## Hint

Compute $f'(x)$ for $f(x)=x^2\sin(1/x)$ and see what happens to $f'(x)/g'(x)$ as $x\to 0$. Then factor the expression.

## Solution

Why l'Hôpital's Rule does not apply: with $f(x)=x^2\sin(1/x)$ and $g(x)=\tan x$, for $x\neq 0$

$$f'(x)=2x\sin\frac{1}{x}-\cos\frac{1}{x},\qquad g'(x)=\sec^2x.$$

As $x\to 0$, $\cos(1/x)$ oscillates between $-1$ and $1$, so $\frac{f'(x)}{g'(x)}$ has no limit. l'Hôpital's Rule requires that this quotient have a limit (finite or infinite), so it cannot be used.

Finding the limit by other means:

$$\frac{x^2\sin(1/x)}{\tan x}=\frac{x}{\tan x}\cdot x\sin\frac{1}{x}.$$

Because $\frac{x}{\tan x}\to 1$ and $\left|x\sin\frac{1}{x}\right|\le |x|\to 0$ (squeeze theorem), the product has limit $1\cdot 0=0$.

$$\boxed{0}$$