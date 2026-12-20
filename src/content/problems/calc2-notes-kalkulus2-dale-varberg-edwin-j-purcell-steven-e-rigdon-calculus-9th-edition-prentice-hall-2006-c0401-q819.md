---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q819"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 19
question_label: "8.2 Exercise 19"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q819.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to 0} (x + e^{x/3})^{3/x}$$

## Hint

This is $1^\infty$. Take logarithms and apply l'Hôpital's Rule to $\frac{3\ln(x + e^{x/3})}{x}$.

## Solution

Set $y = (x + e^{x/3})^{3/x}$. Then

$$\ln y = \frac{3\ln(x + e^{x/3})}{x}$$

As $x \to 0$, $\ln(x + e^{x/3}) \to \ln 1 = 0$, so this is $0/0$. By l'Hôpital's Rule:

$$\lim_{x \to 0} \ln y = \lim_{x \to 0} \frac{3 \cdot \dfrac{1 + \frac{1}{3}e^{x/3}}{x + e^{x/3}}}{1} = 3 \cdot \frac{1 + \frac{1}{3}}{1} = 3 \cdot \frac{4}{3} = 4$$

Therefore

$$\lim_{x \to 0} (x + e^{x/3})^{3/x} = e^4$$

$$\boxed{e^4}$$
