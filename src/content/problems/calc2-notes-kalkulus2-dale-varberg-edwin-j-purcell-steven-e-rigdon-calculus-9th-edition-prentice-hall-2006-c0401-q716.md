---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q716"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 16
question_label: "8.1 Exercise 16"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q716.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to 0}\frac{\sin x-\tan x}{x^2\sin x}$$

## Hint

Write $\sin x-\tan x=\sin x\left(1-\frac{1}{\cos x}\right)$ and cancel the common factor $\sin x$ before taking the limit.

## Solution

For $x\neq 0$,

$$\frac{\sin x-\tan x}{x^2\sin x}=\frac{\sin x\left(1-\frac{1}{\cos x}\right)}{x^2\sin x}=\frac{\cos x-1}{x^2\cos x}.$$

The form is still $0/0$, and by l'Hôpital's Rule $\frac{\cos x-1}{x^2}\to\frac{-\sin x}{2x}\to-\frac{1}{2}$, while $\frac{1}{\cos x}\to 1$. Hence

$$\lim_{x\to 0}\frac{\sin x-\tan x}{x^2\sin x}=-\frac{1}{2}\cdot 1=-\frac{1}{2}.$$

$$\boxed{-\frac{1}{2}}$$