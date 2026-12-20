---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q715"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 15
question_label: "8.1 Exercise 15"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q715.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to 0}\frac{\tan x-x}{\sin 2x-2x}$$

## Hint

The form is $0/0$. Apply l'Hôpital's Rule, then use $\sec^2x-1=\tan^2x$ and $1-\cos 2x=2\sin^2x$.

## Solution

At $x=0$ both numerator and denominator equal $0$. By l'Hôpital's Rule,

$$\lim_{x\to 0}\frac{\tan x-x}{\sin 2x-2x}=\lim_{x\to 0}\frac{\sec^2x-1}{2\cos 2x-2}.$$

Since $\sec^2x-1=\tan^2x$ and $2\cos 2x-2=-2(1-\cos 2x)=-4\sin^2x$,

$$\lim_{x\to 0}\frac{\tan^2x}{-4\sin^2x}=-\frac{1}{4}\lim_{x\to 0}\left(\frac{\tan x}{\sin x}\right)^2=-\frac{1}{4}\lim_{x\to 0}\frac{1}{\cos^2x}=-\frac{1}{4}.$$

$$\boxed{-\frac{1}{4}}$$