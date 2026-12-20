---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q807"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 7
question_label: "8.2 Exercise 7"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q807.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to \infty} \frac{\ln(\ln x^{1000})}{\ln x}$$

## Hint

Simplify the numerator with $\ln x^{1000} = 1000 \ln x$, then split the fraction into two terms.

## Solution

Since $\ln x^{1000} = 1000 \ln x$:

$$\frac{\ln(\ln x^{1000})}{\ln x} = \frac{\ln 1000 + \ln(\ln x)}{\ln x} = \frac{\ln 1000}{\ln x} + \frac{\ln(\ln x)}{\ln x}$$

The first term tends to $0$ because $\ln x \to \infty$. For the second, the form is $\infty/\infty$, so l'Hôpital gives:

$$\lim_{x \to \infty} \frac{\ln(\ln x)}{\ln x} = \lim_{x \to \infty} \frac{\frac{1}{\ln x} \cdot \frac{1}{x}}{\frac{1}{x}} = \lim_{x \to \infty} \frac{1}{\ln x} = 0$$

Therefore the limit is $0 + 0 = 0$.

$$\boxed{0}$$
