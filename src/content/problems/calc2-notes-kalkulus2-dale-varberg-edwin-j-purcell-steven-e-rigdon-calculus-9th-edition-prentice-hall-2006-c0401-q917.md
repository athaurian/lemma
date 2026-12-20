---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q917"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 17
question_label: "8.3 Exercise 17"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q917.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-24, evaluate each improper integral or show that it diverges.

$$\int_{-\infty}^{\infty} \frac{x}{\sqrt{x^2+9}}\,dx$$

## Hint

Split the integral at $0$. The integrand is odd, but check whether each half converges.

## Solution

The integrand is odd, but that does not by itself make the improper integral converge. On $[0,b]$,

$$\int_0^{b} \frac{x\,dx}{\sqrt{x^2+9}} = \left[\sqrt{x^2+9}\right]_0^{b} = \sqrt{b^2+9} - 3,$$

and this grows without bound as $b \to \infty$. Since one half already diverges, the integral over $(-\infty,\infty)$ $\boxed{\text{diverges}}$.
