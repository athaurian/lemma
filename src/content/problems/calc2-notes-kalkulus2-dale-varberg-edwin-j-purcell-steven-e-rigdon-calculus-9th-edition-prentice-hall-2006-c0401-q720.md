---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q720"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 20
question_label: "8.1 Exercise 20"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q720.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to 0}\frac{\cosh x-1}{x^2}$$

## Hint

At $x=0$, $\cosh x-1=0$ and $x^2=0$. Apply l'Hôpital's Rule twice, or use $\cosh x-1=2\sinh^2(x/2)$.

## Solution

The form is $0/0$. Since $\frac{d}{dx}\cosh x=\sinh x$,

$$\lim_{x\to 0}\frac{\cosh x-1}{x^2}=\lim_{x\to 0}\frac{\sinh x}{2x}.$$

This is again $0/0$, so apply the rule once more:

$$\lim_{x\to 0}\frac{\cosh x}{2}=\frac{1}{2}.$$

$$\boxed{\frac{1}{2}}$$