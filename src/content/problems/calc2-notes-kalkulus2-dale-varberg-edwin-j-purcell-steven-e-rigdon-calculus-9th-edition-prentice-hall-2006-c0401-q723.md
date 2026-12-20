---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q723"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 23
question_label: "8.1 Exercise 23"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q723.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to 0}\frac{\int_0^x \sqrt{1+\sin t}\,dt}{x}$$

## Hint

Both the integral and $x$ equal $0$ at $x=0$. Apply l'Hôpital's Rule together with the Fundamental Theorem of Calculus.

## Solution

The numerator $\int_0^x\sqrt{1+\sin t}\,dt\to 0$ and $x\to 0$, so the form is $0/0$. By the Fundamental Theorem of Calculus, $\frac{d}{dx}\int_0^x\sqrt{1+\sin t}\,dt=\sqrt{1+\sin x}$. Hence, by l'Hôpital's Rule,

$$\lim_{x\to 0}\frac{\int_0^x\sqrt{1+\sin t}\,dt}{x}=\lim_{x\to 0}\frac{\sqrt{1+\sin x}}{1}=\sqrt{1+0}=1.$$

$$\boxed{1}$$