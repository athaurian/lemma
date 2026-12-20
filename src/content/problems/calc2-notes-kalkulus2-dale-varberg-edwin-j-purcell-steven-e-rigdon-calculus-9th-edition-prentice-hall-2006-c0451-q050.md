---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q050"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 38
question_label: "8.4 Exercise 38"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q050.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Evaluate $\int_{-1}^1 \frac{dx}{x\sqrt{-\ln|x|}}$ or show that it diverges.

## Hint

The integrand is unbounded at $x=0$. On $(0,1]$, substitute $v = -\ln x$.

## Solution

The integrand is unbounded at $x = 0$. Consider the right-hand piece $\int_0^1 \frac{dx}{x\sqrt{-\ln x}}$. With $v = -\ln x$, $dv = -dx/x$, and $x$ from $\varepsilon$ to $1$ corresponds to $v$ from $-\ln\varepsilon$ to $0$. Hence

$$\int_{\varepsilon}^{1} \frac{dx}{x\sqrt{-\ln x}} = \int_0^{-\ln\varepsilon} \frac{dv}{\sqrt{v}} = 2\sqrt{-\ln\varepsilon} \to \infty \quad (\varepsilon \to 0^+).$$

So the right-hand piece diverges. The left-hand piece behaves the same way (it tends to $-\infty$). The integral diverges.