---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q702"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 2
question_label: "8.1 Exercise 2"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q702.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to \pi/2}\frac{\cos x}{\frac{1}{2}\pi-x}$$

## Hint

At $x=\pi/2$ both $\cos x$ and $\frac{1}{2}\pi-x$ equal $0$, so the form is $0/0$. Apply l'Hôpital's Rule, or substitute $u=\frac{1}{2}\pi-x$.

## Solution

At $x=\pi/2$, $\cos x=0$ and $\frac{1}{2}\pi-x=0$, so the limit has the form $0/0$. By l'Hôpital's Rule,

$$\lim_{x\to \pi/2}\frac{\cos x}{\frac{1}{2}\pi-x}=\lim_{x\to \pi/2}\frac{-\sin x}{-1}=\sin\frac{\pi}{2}=1.$$

The substitution $u=\frac{1}{2}\pi-x$ gives the same result: $\lim_{u\to 0}\frac{\sin u}{u}=1$.

$$\boxed{1}$$