---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q838"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 38
question_label: "8.2 Exercise 38"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q838.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to 0^+} (\ln x \cot x)$$

## Hint

This is $(-\infty)(\infty)$: write $\cot x = \frac{\cos x}{\sin x}$ and use $\sin x \sim x$.

## Solution

$$\ln x \cot x = \frac{\ln x \cos x}{\sin x}$$

As $x \to 0^+$: $\cos x \to 1$ and $\sin x \sim x$, so the expression behaves like $\dfrac{\ln x}{x}$. Since $\ln x \to -\infty$ and $x \to 0^+$,

$$\frac{\ln x}{x} \to -\infty$$

and therefore $\ln x \cot x \to -\infty$.

$$\boxed{-\infty}$$
