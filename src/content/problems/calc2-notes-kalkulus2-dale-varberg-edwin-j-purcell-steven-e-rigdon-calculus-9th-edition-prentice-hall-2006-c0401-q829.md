---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q829"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 29
question_label: "8.2 Exercise 29"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q829.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to 0} \left(\csc x - \frac{1}{x}\right)$$

## Hint

This is $\infty - \infty$: combine the terms over the common denominator $x\sin x$.

## Solution

$$\csc x - \frac{1}{x} = \frac{1}{\sin x} - \frac{1}{x} = \frac{x - \sin x}{x\sin x}$$

The form is $0/0$, so apply l'Hôpital's Rule:

$$\lim_{x \to 0} \frac{x - \sin x}{x\sin x} = \lim_{x \to 0} \frac{1 - \cos x}{\sin x + x\cos x}$$

This is again $0/0$, so apply l'Hôpital's Rule once more:

$$= \lim_{x \to 0} \frac{\sin x}{\cos x + \cos x - x\sin x} = \frac{0}{2} = 0$$

$$\boxed{0}$$
