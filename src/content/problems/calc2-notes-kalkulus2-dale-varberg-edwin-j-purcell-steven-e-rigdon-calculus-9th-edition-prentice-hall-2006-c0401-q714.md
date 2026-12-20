---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q714"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 14
question_label: "8.1 Exercise 14"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q714.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to 0^-}\frac{3\sin x}{\sqrt{-x}}$$

## Hint

For $x\to 0^-$ we have $-x>0$, and both $3\sin x$ and $\sqrt{-x}$ equal $0$ in the limit. Apply l'Hôpital's Rule.

## Solution

As $x\to 0^-$, $3\sin x\to 0$ and $\sqrt{-x}\to 0$, so the form is $0/0$. By l'Hôpital's Rule, using $\frac{d}{dx}\sqrt{-x}=\frac{-1}{2\sqrt{-x}}$,

$$\lim_{x\to 0^-}\frac{3\sin x}{\sqrt{-x}}=\lim_{x\to 0^-}\frac{3\cos x}{\frac{-1}{2\sqrt{-x}}}=\lim_{x\to 0^-}\left(-6\sqrt{-x}\cos x\right)=0.$$

$$\boxed{0}$$