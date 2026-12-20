---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q842"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 42
question_label: "8.2 Exercise 42"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q842.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 442)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

42. Find each limit.

(a) $\lim_{x \to 0^+} x^x$

(b) $\lim_{x \to 0^+} (x^x)^x$

(c) $\lim_{x \to 0^+} x^{(x^x)}$

(d) $\lim_{x \to 0^+} ((x^x)^x)^x$

(e) $\lim_{x \to 0^+} x^{(x^{(x^x)})}$

## Hint

Every part is a $0^0$ form. Take logarithms and use $x^r \ln x \to 0$ for every fixed power, together with $x^x \to 1$.

## Solution

Take logarithms in each part, using $\ln(a^b) = b\ln a$ and $x^s\ln x \to 0$ for any fixed power $x^s$.

**(a)** $\ln y = x\ln x \to 0$, so $y \to e^0 = 1$.

**(b)** $(x^x)^x = x^{x^2}$, so $\ln y = x^2\ln x \to 0$ and $y \to 1$.

**(c)** $\ln y = x^x \ln x$. Since $x^x \to 1$ and $\ln x \to -\infty$, this tends to $-\infty$, so $y \to 0$.

**(d)** $((x^x)^x)^x = (x^{x^2})^x = x^{x^3}$, so $\ln y = x^3\ln x \to 0$ and $y \to 1$.

**(e)** Write $y = x^{(x^{(x^x)})}$, so $\ln y = x^{(x^x)}\ln x$. Since $x^x \ln x \to -\infty$, $x^{(x^x)} = e^{x^x\ln x} \to 0$. More precisely, $x^x = e^{x\ln x} = 1 + x\ln x + O(x^2(\ln x)^2)$, so
$$x^{(x^x)} = e^{x^x\ln x} = x\, e^{x(\ln x)^2 + \cdots} \sim x$$
and therefore $\ln y = x^{(x^x)}\ln x \sim x\ln x \to 0$. Hence $y \to e^0 = 1$.

$$\boxed{\text{(a) } 1 \quad \text{(b) } 1 \quad \text{(c) } 0 \quad \text{(d) } 1 \quad \text{(e) } 1}$$
