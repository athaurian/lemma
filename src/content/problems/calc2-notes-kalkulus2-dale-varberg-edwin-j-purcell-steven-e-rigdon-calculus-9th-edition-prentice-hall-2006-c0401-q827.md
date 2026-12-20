---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q827"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 27
question_label: "8.2 Exercise 27"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q827.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to 0^+} (\sin x)^x$$

## Hint

A $0^0$ form: take logarithms and use $x\ln x \to 0$ together with $\frac{\sin x}{x} \to 1$.

## Solution

Set $y = (\sin x)^x$. Then

$$\ln y = x\ln(\sin x) = x\ln x + x\ln\left(\frac{\sin x}{x}\right)$$

We know $x\ln x \to 0$ as $x \to 0^+$ (l'Hôpital on $\frac{\ln x}{1/x}$), and since $\frac{\sin x}{x} \to 1$, the second term $x\ln\left(\frac{\sin x}{x}\right) \to 0 \cdot 0 = 0$. Hence $\ln y \to 0$ and $y \to e^0 = 1$.

$$\boxed{1}$$
