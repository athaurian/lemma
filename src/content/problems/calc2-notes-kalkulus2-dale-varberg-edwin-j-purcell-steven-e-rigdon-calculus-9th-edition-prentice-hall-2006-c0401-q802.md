---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q802"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 2
question_label: "8.2 Exercise 2"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q802.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to \infty} \frac{(\ln x)^2}{2^x}$$

## Hint

This is an $\infty/\infty$ form. Apply l'Hôpital's Rule and use $\ln x / x \to 0$ together with $2^{-x} \to 0$.

## Solution

The limit has the form $\infty/\infty$, so apply l'Hôpital's Rule:

$$\lim_{x \to \infty} \frac{(\ln x)^2}{2^x} = \lim_{x \to \infty} \frac{2 \ln x \cdot \frac{1}{x}}{2^x \ln 2} = \frac{2}{\ln 2} \lim_{x \to \infty} \frac{\ln x}{x \, 2^x}$$

Now $\frac{\ln x}{x} \to 0$ (l'Hôpital on $\ln x / x$) and $2^x \to \infty$, so the product tends to $0$:

$$= \frac{2}{\ln 2} \cdot 0 = 0$$

$$\boxed{0}$$
