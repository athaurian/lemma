---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q711"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 11
question_label: "8.1 Exercise 11"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q711.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{t\to 1}\frac{\sqrt{t}-t^2}{\ln t}$$

## Hint

At $t=1$ both $\sqrt{t}-t^2$ and $\ln t$ equal $0$, so apply l'Hôpital's Rule.

## Solution

As $t\to 1$, $\sqrt{t}-t^2\to 0$ and $\ln t\to 0$, so the form is $0/0$. By l'Hôpital's Rule,

$$\lim_{t\to 1}\frac{\sqrt{t}-t^2}{\ln t}=\lim_{t\to 1}\frac{\frac{1}{2\sqrt{t}}-2t}{\frac{1}{t}}=\lim_{t\to 1}\left(\frac{\sqrt{t}}{2}-2t^2\right)=\frac{1}{2}-2=-\frac{3}{2}.$$

$$\boxed{-\frac{3}{2}}$$