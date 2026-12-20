---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q054"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 42
question_label: "8.4 Exercise 42"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q054.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 455)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Find the area of the region between the curves $y = 1/x$ and $y = 1/(x^3+x)$ for $0 < x \le 1$.

## Hint

Simplify $1/x - 1/(x^3+x)$ before integrating. The integral is improper at $x=0$.

## Solution

Since $1/x \ge 1/(x^3+x)$ on $(0,1]$, the area is

$$A = \int_0^1 \left(\frac{1}{x} - \frac{1}{x^3+x}\right)dx.$$

Now $\frac{1}{x} - \frac{1}{x(x^2+1)} = \frac{x^2+1-1}{x(x^2+1)} = \frac{x}{x^2+1}$, so

$$A = \int_0^1 \frac{x\,dx}{x^2+1} = \left[\frac{1}{2}\ln(x^2+1)\right]_0^1 = \frac{1}{2}\ln 2.$$

The region has area $\frac{1}{2}\ln 2$.