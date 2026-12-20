---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q816"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 16
question_label: "8.2 Exercise 16"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q816.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to 0} (\cos x)^{\csc x}$$

## Hint

A $1^\infty$ form: take logarithms, then compute $\frac{\ln \cos x}{\sin x}$ by l'Hôpital's Rule.

## Solution

Set $y = (\cos x)^{\csc x}$. Then

$$\ln y = \csc x \cdot \ln \cos x = \frac{\ln \cos x}{\sin x}$$

As $x \to 0$ this is $0/0$. Applying l'Hôpital's Rule:

$$\lim_{x \to 0} \frac{\ln \cos x}{\sin x} = \lim_{x \to 0} \frac{-\tan x}{\cos x} = \lim_{x \to 0} \frac{-\sin x}{\cos^2 x} = \frac{0}{1} = 0$$

Hence $\ln y \to 0$ and $y \to e^0 = 1$.

$$\boxed{1}$$
