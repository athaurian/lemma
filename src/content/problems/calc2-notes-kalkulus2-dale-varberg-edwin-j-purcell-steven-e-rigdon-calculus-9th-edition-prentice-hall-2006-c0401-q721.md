---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q721"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 21
question_label: "8.1 Exercise 21"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q721.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to 0^+}\frac{1-\cos x-x\sin x}{2-2\cos x-\sin^2 x}$$

## Hint

The form is $0/0$. Apply l'Hôpital's Rule repeatedly and watch for the step where the form stops being indeterminate.

## Solution

As $x\to 0^+$, the numerator $1-\cos x-x\sin x\to 1-1-0=0$ and the denominator $2-2\cos x-\sin^2x\to 2-2-0=0$. First application, with $N'=-x\cos x$ and $D'=2\sin x-2\sin x\cos x=2\sin x-\sin 2x$:

$$\lim_{x\to 0^+}\frac{-x\cos x}{2\sin x-\sin 2x}.$$

The form is still $0/0$. Second application:

$$\lim_{x\to 0^+}\frac{-\cos x+x\sin x}{2\cos x-2\cos 2x}.$$

The numerator $\to -1$, while the denominator $\to 0$ and is positive near $0$ (indeed $2\cos x-2\cos 2x\sim 3x^2$). Hence for $x>0$ near $0$ the quotient is negative with arbitrarily large magnitude:

$$\boxed{-\infty}$$