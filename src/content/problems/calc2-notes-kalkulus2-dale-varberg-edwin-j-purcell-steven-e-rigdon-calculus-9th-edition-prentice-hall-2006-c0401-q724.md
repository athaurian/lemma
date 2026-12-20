---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q724"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 24
question_label: "8.1 Exercise 24"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q724.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to 0^+}\frac{\int_0^x \sqrt{t}\cos t\,dt}{x^2}$$

## Hint

Both the integral and $x^2$ equal $0$ at $x=0$. Apply l'Hôpital's Rule and the Fundamental Theorem of Calculus.

## Solution

As $x\to 0^+$, $\int_0^x\sqrt{t}\cos t\,dt\to 0$ and $x^2\to 0$, so the form is $0/0$. By the Fundamental Theorem of Calculus and l'Hôpital's Rule,

$$\lim_{x\to 0^+}\frac{\int_0^x\sqrt{t}\cos t\,dt}{x^2}=\lim_{x\to 0^+}\frac{\sqrt{x}\cos x}{2x}=\lim_{x\to 0^+}\frac{\cos x}{2\sqrt{x}}=+\infty,$$

since $\cos x\to 1$ and $\sqrt{x}\to 0^+$.

$$\boxed{+\infty}$$